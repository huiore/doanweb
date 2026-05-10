// Nút trên menu hiện popup lựa chọn
document.addEventListener("click", function (e) {
  const userMenuButton = document.getElementById("user-menu-button");
  const userDropdown = document.getElementById("user-dropdown");

  if (!userMenuButton || !userDropdown) return;

  // Toggle menu khi nhấn nút (hoặc các phần tử bên trong nút như icon)
  if (userMenuButton.contains(e.target)) {
    e.stopPropagation();
    userDropdown.classList.toggle("hidden");

    if (!userDropdown.classList.contains("hidden")) {
      userDropdown.classList.add(
        "animate-in",
        "fade-in",
        "zoom-in-95",
        "duration-200",
      );
    }
  }
  // Đóng menu khi nhấn ra ngoài
  else if (!userDropdown.contains(e.target)) {
    userDropdown.classList.add("hidden");
  }
});

function loadComponent(id, filePath) {
  return fetch(filePath)
    .then((response) => response.text())
    .then((data) => {
      document.getElementById(id).innerHTML = data;
    })
    .catch((error) => console.error("Lỗi khi tải component:", error));
}

// Gọi hàm để load header và footer
loadComponent("header-component", "components/header.html").then(() => {
  checkAuth();
});
loadComponent("footer-component", "components/footer.html");

function checkAuth() {
  const user = JSON.parse(localStorage.getItem('user'));
  const loginBtn = document.querySelector('a.btn[href="login.html"]');
  const userMenu = document.getElementById('user-menu-container');
  const logoutBtn = document.querySelector('a[href="#"][class*="text-red-600"]');

  if (user) {
    if (loginBtn) loginBtn.classList.add('hidden');
    if (userMenu) userMenu.classList.remove('hidden');

    // Thêm tên user vào dropdown nếu muốn
    const dropdownHeader = document.querySelector('#user-dropdown .py-2');
    if (dropdownHeader && !document.getElementById('user-name-display')) {
      const nameDiv = document.createElement('div');
      nameDiv.id = 'user-name-display';
      nameDiv.className = 'px-4 py-2 text-xs font-bold text-gray-500 uppercase tracking-wider border-b border-gray-100';
      nameDiv.textContent = `Xin chào, ${user.full_name}`;
      dropdownHeader.prepend(nameDiv);
    }
  } else {
    if (loginBtn) loginBtn.classList.remove('hidden');
    if (userMenu) userMenu.classList.add('hidden');
  }

  if (logoutBtn) {
    logoutBtn.addEventListener('click', (e) => {
      e.preventDefault();
      localStorage.removeItem('user');
      window.location.reload();
    });
  }
}

// Hỗ trợ nhiều slider độc lập trên trang
function setupSlider(sliderId, leftBtnId, rightBtnId) {
  const slider = document.getElementById(sliderId);
  const btnLeft = document.getElementById(leftBtnId);
  const btnRight = document.getElementById(rightBtnId);
  if (slider && btnLeft && btnRight) {
    btnLeft.addEventListener("click", () => {
      slider.scrollBy({ left: -slider.offsetWidth, behavior: "smooth" });
    });
    btnRight.addEventListener("click", () => {
      slider.scrollBy({ left: slider.offsetWidth, behavior: "smooth" });
    });
    function updateButtons() {
      btnLeft.style.display = slider.scrollLeft > 10 ? "flex" : "none";
      btnRight.style.display =
        slider.scrollLeft + slider.offsetWidth < slider.scrollWidth - 10
          ? "flex"
          : "none";
    }
    slider.addEventListener("scroll", updateButtons);
    window.addEventListener("resize", updateButtons);
    updateButtons();
  }
}

document.addEventListener("DOMContentLoaded", () => {
  // 1. Setup Sliders và Load dữ liệu
  setupSlider("accommodation-slider", "slide-left", "slide-right");
  setupSlider("accommodation-slider-2", "slide2-left", "slide2-right");
  fetchFlights();

  // 2. Xử lý Tìm kiếm
  const searchBtn = document.getElementById('search-button');
  if (searchBtn) {
    searchBtn.addEventListener('click', () => {
      const location = document.getElementById('location-input').value.toLowerCase().trim();
      const container = document.getElementById('flights-container');
      if (!container) return;

      const cards = container.querySelectorAll('div.bg-white');
      let found = false;
      cards.forEach(card => {
        const toCity = card.querySelectorAll('.text-2xl.font-bold')[1]?.textContent.toLowerCase() || "";
        if (toCity.includes(location) || location === "") {
          card.style.display = 'block';
          found = true;
        } else {
          card.style.display = 'none';
        }
      });
      if (!found && location !== "") alert("Không tìm thấy chuyến bay.");
      document.getElementById('flights-section')?.scrollIntoView({ behavior: 'smooth' });
    });
  }

  // 3. Xử lý Bản đồ
  let map, marker, selectedCoords;
  const openMapBtn = document.getElementById('open-map-btn');
  const mapModal = document.getElementById('map-modal');

  if (openMapBtn && mapModal) {
    openMapBtn.addEventListener('click', () => {
      mapModal.classList.remove('hidden');
      mapModal.classList.add('flex');

      if (!map) {
        map = L.map('map').setView([10.762622, 106.660172], 13);
        L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png').addTo(map);
        map.on('click', (e) => {
          selectedCoords = e.latlng;
          if (marker) marker.setLatLng(e.latlng);
          else marker = L.marker(e.latlng).addTo(map);
        });
      }
      setTimeout(() => map.invalidateSize(), 200);
    });
  }

  // Đóng bản đồ và xác nhận (Giữ nguyên các nút close-map-btn và confirm-location-btn nếu đã có)
  document.getElementById('close-map-btn')?.addEventListener('click', () => {
    mapModal.classList.add('hidden');
    mapModal.classList.remove('flex');
  });

  document.getElementById('confirm-location-btn')?.addEventListener('click', async () => {
    if (selectedCoords) {
      const res = await fetch(`https://nominatim.openstreetmap.org/reverse?format=json&lat=${selectedCoords.lat}&lon=${selectedCoords.lng}`);
      const data = await res.json();
      document.getElementById('location-input').value = data.address.city || data.display_name.split(',')[0];
      mapModal.classList.add('hidden');
      mapModal.classList.remove('flex');
    }
  });
});


async function fetchFlights() {
  const container = document.getElementById('flights-container');
  if (!container) return;

  try {
    const response = await fetch('../backend/flights.php');
    const flights = await response.json();

    if (flights.length === 0) {
      container.innerHTML = '<p class="col-span-full text-center text-on-surface-variant">Không có chuyến bay nào khả dụng.</p>';
      return;
    }

    container.innerHTML = flights.map(flight => `
      <div class="bg-white dark:bg-slate-800 rounded-2xl shadow-lg p-6 border border-slate-100 dark:border-slate-700 hover:scale-[1.02] transition-all">
        <div class="flex justify-between items-center mb-4">
          <div class="text-2xl font-bold text-primary">${flight.from_city}</div>
          <span class="material-symbols-outlined text-slate-400">flight_takeoff</span>
          <div class="text-2xl font-bold text-primary">${flight.to_city}</div>
        </div>
        <div class="flex justify-between items-end">
          <div>
            <div class="text-xs text-slate-500 uppercase tracking-wider mb-1">Giá từ</div>
            <div class="text-2xl font-black text-on-surface">${new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(flight.price)}</div>
          </div>
          <button class="px-6 py-2 bg-primary text-white rounded-xl font-bold hover:bg-primary-container transition-colors">
            Đặt vé
          </button>
        </div>
      </div>
    `).join('');
  } catch (error) {
    console.error('Error fetching flights:', error);
    container.innerHTML = '<p class="col-span-full text-center text-red-500">Lỗi khi tải dữ liệu chuyến bay.</p>';
  }
}
