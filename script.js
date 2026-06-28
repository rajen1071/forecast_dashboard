// ===========================
// Global Variables
// ===========================
let currentDateRange = "last7days";
let currentDays = 7;
let weeklyChart = null;
let hourlyChart = null;
let currentWeekDataVisible = true;
let previousWeekDataVisible = true;
let isSidebarTransitioning = false;

// Hourly Data for different dates
const hourlyDataByDate = {
  "2025-10-07": {
    labels: ["6am", "7am", "8am", "9am", "10am", "11am", "12pm", "1pm", "2pm", "3pm", "4pm", "5pm", "6pm", "7pm", "8pm", "9pm"],
    sales: [245, 580, 720, 890, 950, 1150, 1240, 1450, 1180, 890, 920, 1050, 1650, 1520, 1235, 850],
    orders: [8, 18, 22, 28, 31, 35, 32, 38, 30, 24, 26, 29, 42, 39, 31, 22],
    avgOrder: [30.63, 32.22, 32.73, 31.79, 30.65, 32.86, 38.75, 38.16, 39.33, 37.08, 35.38, 36.21, 39.29, 38.97, 39.84, 38.64],
    customers: [8, 17, 21, 26, 29, 33, 30, 35, 28, 23, 25, 27, 39, 37, 29, 20]
  },
  "2025-10-06": {
    labels: ["6am", "7am", "8am", "9am", "10am", "11am", "12pm", "1pm", "2pm", "3pm", "4pm", "5pm", "6pm", "7pm", "8pm", "9pm"],
    sales: [180, 420, 580, 720, 650, 890, 980, 1150, 890, 720, 650, 780, 1240, 1080, 950, 630],
    orders: [6, 14, 18, 23, 21, 28, 26, 32, 24, 20, 19, 22, 34, 30, 26, 17],
    avgOrder: [30, 30, 32.22, 31.30, 30.95, 31.79, 37.69, 35.94, 37.08, 36, 34.21, 35.45, 36.47, 36, 36.54, 37.06],
    customers: [6, 13, 17, 21, 20, 26, 24, 30, 22, 19, 18, 20, 32, 28, 24, 16]
  },
  "2025-10-05": {
    labels: ["6am", "7am", "8am", "9am", "10am", "11am", "12pm", "1pm", "2pm", "3pm", "4pm", "5pm", "6pm", "7pm", "8pm", "9pm"],
    sales: [280, 620, 850, 1020, 1180, 1320, 1480, 1650, 1420, 1180, 1250, 1380, 1820, 1680, 1450, 920],
    orders: [9, 20, 26, 32, 36, 40, 38, 42, 36, 30, 32, 35, 46, 43, 37, 24],
    avgOrder: [31.11, 31, 32.69, 31.88, 32.78, 33, 38.95, 39.29, 39.44, 39.33, 39.06, 39.43, 39.57, 39.07, 39.19, 38.33],
    customers: [9, 19, 25, 30, 34, 38, 36, 40, 34, 28, 30, 33, 43, 41, 35, 22]
  },
  "2025-10-04": {
    labels: ["6am", "7am", "8am", "9am", "10am", "11am", "12pm", "1pm", "2pm", "3pm", "4pm", "5pm", "6pm", "7pm", "8pm", "9pm"],
    sales: [320, 680, 920, 1120, 1280, 1450, 1580, 1750, 1520, 1280, 1350, 1480, 1920, 1780, 1550, 980],
    orders: [10, 22, 28, 35, 39, 44, 41, 45, 39, 33, 35, 38, 49, 46, 40, 26],
    avgOrder: [32, 30.91, 32.86, 32, 32.82, 32.95, 38.54, 38.89, 38.97, 38.79, 38.57, 38.95, 39.18, 38.70, 38.75, 37.69],
    customers: [10, 21, 27, 33, 37, 42, 39, 43, 37, 31, 33, 36, 46, 44, 38, 24]
  },
  "2025-10-03": {
    labels: ["6am", "7am", "8am", "9am", "10am", "11am", "12pm", "1pm", "2pm", "3pm", "4pm", "5pm", "6pm", "7pm", "8pm", "9pm"],
    sales: [250, 590, 750, 920, 1020, 1180, 1280, 1480, 1220, 950, 980, 1120, 1580, 1450, 1280, 820],
    orders: [8, 19, 23, 29, 33, 36, 33, 39, 31, 25, 27, 30, 40, 37, 33, 21],
    avgOrder: [31.25, 31.05, 32.61, 31.72, 30.91, 32.78, 38.79, 37.95, 39.35, 38, 36.30, 37.33, 39.5, 39.19, 38.79, 39.05],
    customers: [8, 18, 22, 27, 31, 34, 31, 37, 29, 24, 26, 28, 37, 35, 31, 20]
  },
  "2025-10-02": {
    labels: ["6am", "7am", "8am", "9am", "10am", "11am", "12pm", "1pm", "2pm", "3pm", "4pm", "5pm", "6pm", "7pm", "8pm", "9pm"],
    sales: [190, 450, 620, 780, 720, 920, 1050, 1240, 980, 780, 720, 850, 1320, 1180, 1020, 680],
    orders: [6, 15, 19, 25, 23, 29, 28, 33, 26, 21, 20, 24, 36, 32, 28, 18],
    avgOrder: [31.67, 30, 32.63, 31.20, 31.30, 31.72, 37.5, 37.58, 37.69, 37.14, 36, 35.42, 36.67, 36.88, 36.43, 37.78],
    customers: [6, 14, 18, 23, 22, 27, 26, 31, 24, 20, 19, 22, 34, 30, 26, 17]
  },
  "2025-10-01": {
    labels: ["6am", "7am", "8am", "9am", "10am", "11am", "12pm", "1pm", "2pm", "3pm", "4pm", "5pm", "6pm", "7pm", "8pm", "9pm"],
    sales: [260, 600, 780, 950, 1050, 1220, 1320, 1520, 1280, 980, 1020, 1150, 1650, 1520, 1320, 880],
    orders: [8, 19, 24, 30, 34, 37, 34, 40, 33, 26, 28, 31, 42, 39, 34, 23],
    avgOrder: [32.5, 31.58, 32.5, 31.67, 30.88, 32.97, 38.82, 38, 38.79, 37.69, 36.43, 37.10, 39.29, 38.97, 38.82, 38.26],
    customers: [8, 18, 23, 28, 32, 35, 32, 38, 31, 25, 27, 29, 39, 37, 32, 22]
  }
};

// ===========================
// 1. SIDEBAR TOGGLE (COMPLETE FIX - Destroys and Recreates Charts)
// ===========================
const menuToggle = document.getElementById("menuToggle");
const sidebar = document.getElementById("sidebar");
const mainContent = document.getElementById("mainContent");
const body = document.body;

menuToggle.addEventListener("click", (e) => {
  e.stopPropagation();
  e.preventDefault();
  
  if (isSidebarTransitioning) return;
  
  isSidebarTransitioning = true;
  
  sidebar.classList.toggle("collapsed");
  sidebar.classList.toggle("active");
  mainContent.classList.toggle("expanded");
  body.classList.toggle("sidebar-open");
  
  // Wait for CSS transition, then destroy and recreate charts
  setTimeout(() => {
    if (weeklyChart) {
      const weeklyCtx = document.getElementById("weeklyComparisonChart");
      if (weeklyCtx) {
        weeklyChart.destroy();
        const parent = weeklyCtx.parentElement;
        parent.style.width = '100%';
        parent.style.height = '300px';
        initializeWeeklyChart();
      }
    }
    
    if (hourlyChart) {
      const hourlyCtx = document.getElementById("hourlySalesChart");
      if (hourlyCtx) {
        hourlyChart.destroy();
        const parent = hourlyCtx.parentElement;
        parent.style.width = '100%';
        parent.style.height = '300px';
        initializeHourlyChart();
      }
    }
    
    isSidebarTransitioning = false;
  }, 350);
});

// Close sidebar when clicking overlay on mobile
body.addEventListener("click", function(e) {
  if (body.classList.contains("sidebar-open") && 
      !sidebar.contains(e.target) && 
      !menuToggle.contains(e.target)) {
    
    if (isSidebarTransitioning) return;
    
    isSidebarTransitioning = true;
    
    sidebar.classList.remove("active");
    sidebar.classList.add("collapsed");
    body.classList.remove("sidebar-open");
    mainContent.classList.add("expanded");
    
    setTimeout(() => {
      if (weeklyChart) {
        const weeklyCtx = document.getElementById("weeklyComparisonChart");
        if (weeklyCtx) {
          weeklyChart.destroy();
          const parent = weeklyCtx.parentElement;
          parent.style.width = '100%';
          parent.style.height = '300px';
          initializeWeeklyChart();
        }
      }
      
      if (hourlyChart) {
        const hourlyCtx = document.getElementById("hourlySalesChart");
        if (hourlyCtx) {
          hourlyChart.destroy();
          const parent = hourlyCtx.parentElement;
          parent.style.width = '100%';
          parent.style.height = '300px';
          initializeHourlyChart();
        }
      }
      
      isSidebarTransitioning = false;
    }, 350);
  }
});

// ===========================
// 2. MOBILE SEARCH TOGGLE
// ===========================
function addMobileSearchToggle() {
  if (window.innerWidth <= 768) {
    const searchBox = document.querySelector(".search-box");
    if (!document.querySelector(".mobile-search-toggle")) {
      const searchToggle = document.createElement("button");
      searchToggle.className = "mobile-search-toggle";
      searchToggle.innerHTML = '<i class="fas fa-search"></i>';
      searchToggle.style.cssText = `
        background: none;
        border: none;
        color: var(--text-primary);
        font-size: 20px;
        cursor: pointer;
        padding: 8px;
        display: flex;
        align-items: center;
      `;
      searchToggle.addEventListener("click", (e) => {
        e.stopPropagation();
        searchBox.classList.toggle("mobile-active");
      });
      const headerRight = document.querySelector(".header-right");
      headerRight.insertBefore(searchToggle, headerRight.firstChild);
    }
  }
}

window.addEventListener("load", addMobileSearchToggle);

// ===========================
// 3. DROPDOWN POSITIONING HELPER
// ===========================
function positionDropdown(triggerElement, dropdownElement) {
  const rect = triggerElement.getBoundingClientRect();
  const dropdownWidth = dropdownElement.offsetWidth;
  const windowWidth = window.innerWidth;
  
  if (window.innerWidth <= 768) {
    dropdownElement.style.left = '0';
    dropdownElement.style.right = '0';
    dropdownElement.style.top = 'auto';
    dropdownElement.style.bottom = '0';
    return;
  }
  
  let top = rect.bottom + 10;
  let left = rect.left;
  
  if (left + dropdownWidth > windowWidth) {
    left = windowWidth - dropdownWidth - 20;
  }
  
  if (left < 20) {
    left = 20;
  }
  
  dropdownElement.style.left = `${left}px`;
  dropdownElement.style.top = `${top}px`;
  dropdownElement.style.bottom = 'auto';
}

// ===========================
// 4. CLOSE OTHER DROPDOWNS HELPER
// ===========================
function closeOtherDropdowns(except) {
  const notificationDropdown = document.getElementById("notificationDropdown");
  const userDropdown = document.getElementById("userDropdown");
  const userProfile = document.getElementById("userProfile");
  const dateDropdown = document.getElementById("dateDropdown");
  const themeDropdown = document.getElementById("themeDropdown");
  const searchResults = document.getElementById("searchResults");
  
  if (except !== 'notification' && notificationDropdown) {
    notificationDropdown.classList.remove("active");
  }
  if (except !== 'user' && userDropdown && userProfile) {
    userDropdown.classList.remove("active");
    userProfile.classList.remove("active");
  }
  if (except !== 'date' && dateDropdown) {
    dateDropdown.classList.remove("active");
  }
  if (except !== 'theme' && themeDropdown) {
    themeDropdown.classList.remove("active");
  }
  if (except !== 'search' && searchResults) {
    searchResults.classList.remove("active");
  }
}

// ===========================
// 5. THEME SWITCHER
// ===========================
const themeBtn = document.getElementById("themeBtn");
const themeDropdown = document.getElementById("themeDropdown");
const themeOptions = document.querySelectorAll(".theme-options li");
const currentThemeText = document.getElementById("currentTheme");

const savedTheme = localStorage.getItem("dashboard-theme") || "dark";
document.documentElement.setAttribute("data-theme", savedTheme);
updateThemeUI(savedTheme);

themeBtn.addEventListener("click", function (e) {
  e.stopPropagation();
  e.preventDefault();
  
  const isActive = themeDropdown.classList.contains("active");
  closeOtherDropdowns('theme');
  
  if (!isActive) {
    themeDropdown.classList.add("active");
    positionDropdown(themeBtn, themeDropdown);
  } else {
    themeDropdown.classList.remove("active");
  }
});

themeOptions.forEach((option) => {
  option.addEventListener("click", function () {
    const theme = this.getAttribute("data-theme");
    document.documentElement.setAttribute("data-theme", theme);
    localStorage.setItem("dashboard-theme", theme);
    updateThemeUI(theme);
    themeDropdown.classList.remove("active");
    
    setTimeout(() => {
      initializeWeeklyChart();
      initializeHourlyChart();
    }, 100);
    
    showToast(`Theme changed to ${this.querySelector('span').textContent}`);
  });
});

function updateThemeUI(theme) {
  themeOptions.forEach(opt => opt.classList.remove("active"));
  const activeOption = document.querySelector(`.theme-options li[data-theme="${theme}"]`);
  if (activeOption) {
    activeOption.classList.add("active");
    currentThemeText.textContent = activeOption.querySelector('span').textContent.replace(' Mode', '').replace(' Theme', '');
  }
}

// ===========================
// 6. SIDEBAR NAVIGATION
// ===========================
const sidebarNavLinks = document.querySelectorAll(".sidebar-nav a");
sidebarNavLinks.forEach((link) => {
  link.addEventListener("click", function (e) {
    e.preventDefault();
    sidebarNavLinks.forEach((l) => l.parentElement.classList.remove("active"));
    this.parentElement.classList.add("active");
    const sectionId = this.getAttribute("data-section");
    scrollToSection(sectionId);
    
    if (window.innerWidth <= 768) {
      sidebar.classList.add("collapsed");
      sidebar.classList.remove("active");
      body.classList.remove("sidebar-open");
      mainContent.classList.add("expanded");
    }
  });
});

// ===========================
// 7. SEARCH FUNCTIONALITY
// ===========================
const searchInput = document.getElementById("searchInput");
const searchResults = document.getElementById("searchResults");

const searchData = [
  { title: "Total Sales - Oct 07", type: "sales", value: "$8,640", section: "daily" },
  { title: "Total Sales - Oct 06", type: "sales", value: "$6,820", section: "daily" },
  { title: "Sunny Weather Impact", type: "weather", value: "+5.6%", section: "weather" },
  { title: "Rainy Weather Impact", type: "weather", value: "-7.4%", section: "weather" },
  { title: "Weekly Comparison", type: "section", value: "View Chart", section: "weekly" },
  { title: "Peak Hour - 6:00 PM", type: "time", value: "$1,240/hr", section: "drilldown" },
  { title: "Best Day - Saturday", type: "day", value: "$9,450", section: "daily" },
  { title: "Average Order Value", type: "metric", value: "$42.27", section: "dashboard" },
];

searchInput.addEventListener("input", function (e) {
  const query = e.target.value.toLowerCase().trim();
  if (query.length === 0) {
    searchResults.classList.remove("active");
    return;
  }
  const results = searchData.filter(
    (item) =>
      item.title.toLowerCase().includes(query) ||
      item.type.toLowerCase().includes(query) ||
      item.value.toLowerCase().includes(query)
  );
  displaySearchResults(results);
});

function displaySearchResults(results) {
  if (results.length === 0) {
    searchResults.innerHTML = '<div class="no-results">No results found</div>';
    searchResults.classList.add("active");
    return;
  }
  const resultsHTML = results
    .map(
      (item) => `
        <div class="search-result-item" onclick="handleSearchResultClick('${item.section}')">
            <div class="search-result-title">${item.title}</div>
            <div class="search-result-meta">${item.type.toUpperCase()} • ${item.value}</div>
        </div>
    `
    )
    .join("");
  searchResults.innerHTML = resultsHTML;
  searchResults.classList.add("active");
}

function handleSearchResultClick(sectionId) {
  searchResults.classList.remove("active");
  searchInput.value = "";
  const searchBox = document.querySelector(".search-box");
  if (searchBox) {
    searchBox.classList.remove("mobile-active");
  }
  scrollToSection(sectionId);
}

function scrollToSection(sectionId) {
  const targetSection = document.getElementById(sectionId);
  if (targetSection) {
    const headerOffset = window.innerWidth <= 768 ? 70 : 90;
    const elementPosition = targetSection.getBoundingClientRect().top;
    const offsetPosition = elementPosition + window.pageYOffset - headerOffset;
    window.scrollTo({
      top: offsetPosition,
      behavior: "smooth",
    });
    if (sectionId !== "dashboard") {
      targetSection.style.boxShadow = "0 0 0 3px rgba(74, 158, 255, 0.5)";
      setTimeout(() => {
        targetSection.style.boxShadow = "";
      }, 2000);
    }
  }
}

// ===========================
// 8. NOTIFICATION DROPDOWN
// ===========================
const notificationBtn = document.getElementById("notificationBtn");
const notificationDropdown = document.getElementById("notificationDropdown");
const notificationBadge = document.getElementById("notificationBadge");

notificationBtn.addEventListener("click", function (e) {
  e.stopPropagation();
  e.preventDefault();
  const isActive = notificationDropdown.classList.contains("active");
  closeOtherDropdowns('notification');
  if (!isActive) {
    notificationDropdown.classList.add("active");
    positionDropdown(notificationBtn, notificationDropdown);
  } else {
    notificationDropdown.classList.remove("active");
  }
});

const markReadBtn = document.querySelector(".mark-read-btn");
if (markReadBtn) {
  markReadBtn.addEventListener("click", function () {
    const unreadItems = document.querySelectorAll(".notification-item.unread");
    unreadItems.forEach((item) => item.classList.remove("unread"));
    notificationBadge.style.display = "none";
  });
}

const notificationItems = document.querySelectorAll(".notification-item");
notificationItems.forEach((item) => {
  item.addEventListener("click", function () {
    this.classList.remove("unread");
    updateBadgeCount();
  });
});

function updateBadgeCount() {
  const unreadCount = document.querySelectorAll(".notification-item.unread").length;
  if (unreadCount > 0) {
    notificationBadge.textContent = unreadCount;
    notificationBadge.style.display = "flex";
  } else {
    notificationBadge.style.display = "none";
  }
}

// ===========================
// 9. USER DROPDOWN & LOGOUT
// ===========================
const userProfile = document.getElementById("userProfile");
const userDropdown = document.getElementById("userDropdown");
const logoutBtn = document.getElementById("logoutBtn");

userProfile.addEventListener("click", function (e) {
  e.stopPropagation();
  e.preventDefault();
  const isActive = userDropdown.classList.contains("active");
  closeOtherDropdowns('user');
  if (!isActive) {
    userDropdown.classList.add("active");
    userProfile.classList.add("active");
    positionDropdown(userProfile, userDropdown);
  } else {
    userDropdown.classList.remove("active");
    userProfile.classList.remove("active");
  }
});

logoutBtn.addEventListener("click", function (e) {
  e.preventDefault();
  if (confirm("Are you sure you want to logout?")) {
    document.body.style.opacity = "0";
    document.body.style.transition = "opacity 0.5s ease";
    setTimeout(() => {
      localStorage.clear();
      sessionStorage.clear();
      alert("You have been successfully logged out!");
      location.reload();
    }, 500);
  }
});

// ===========================
// 10. DATE RANGE PICKER
// ===========================
const dateRangeBtn = document.getElementById("dateRangeBtn");
const dateDropdown = document.getElementById("dateDropdown");
const selectedDateRangeText = document.getElementById("selectedDateRange");
const dateOptions = document.querySelectorAll(".date-options li");

dateRangeBtn.addEventListener("click", function (e) {
  e.stopPropagation();
  e.preventDefault();
  const isActive = dateDropdown.classList.contains("active");
  closeOtherDropdowns('date');
  if (!isActive) {
    dateDropdown.classList.add("active");
    positionDropdown(dateRangeBtn, dateDropdown);
  } else {
    dateDropdown.classList.remove("active");
  }
});

dateOptions.forEach((option) => {
  option.addEventListener("click", function () {
    dateOptions.forEach((opt) => opt.classList.remove("active"));
    this.classList.add("active");
    const range = this.getAttribute("data-range");
    const days = this.getAttribute("data-days");
    const rangeText = this.querySelector("span").textContent;
    selectedDateRangeText.textContent = rangeText;
    currentDateRange = range;
    currentDays = days;
    dateDropdown.classList.remove("active");
    if (range === "custom") {
      showCustomDatePicker();
    } else {
      updateDashboardData(range, days);
    }
  });
});

// ===========================
// 11. WEEKLY CHART WITH TOGGLE (UPDATED WITH RESIZE DELAY)
// ===========================
function toggleWeekData(week) {
  if (week === "current") {
    if (currentWeekDataVisible && !previousWeekDataVisible) {
      showToast("At least one week must be visible");
      return;
    }
    currentWeekDataVisible = !currentWeekDataVisible;
  } else {
    if (previousWeekDataVisible && !currentWeekDataVisible) {
      showToast("At least one week must be visible");
      return;
    }
    previousWeekDataVisible = !previousWeekDataVisible;
  }
  
  const buttons = document.querySelectorAll(".chart-toggle-btn");
  buttons.forEach(btn => {
    const btnWeek = btn.getAttribute("data-week");
    if (btnWeek === week) {
      btn.classList.toggle("active");
    }
  });
  
  initializeWeeklyChart();
  
  const visibleWeeks = [];
  if (currentWeekDataVisible) visibleWeeks.push("Current Week");
  if (previousWeekDataVisible) visibleWeeks.push("Previous Week");
  showToast(`Showing: ${visibleWeeks.join(" and ")}`);
}

function initializeWeeklyChart() {
  const ctx = document.getElementById("weeklyComparisonChart");
  if (!ctx) return;
  if (weeklyChart) {
    weeklyChart.destroy();
  }
  const datasets = [];
  
  if (currentWeekDataVisible) {
    datasets.push({
      label: "Current Week",
      data: [6820, 8640, 8700, 7480, 8950, 10240, 9450],
      borderColor: getComputedStyle(document.documentElement).getPropertyValue('--primary-color').trim(),
      backgroundColor: "rgba(74, 158, 255, 0.1)",
      borderWidth: 3,
      tension: 0.4,
      fill: true,
      pointRadius: 6,
      pointHoverRadius: 8,
      pointBackgroundColor: getComputedStyle(document.documentElement).getPropertyValue('--primary-color').trim(),
      pointBorderColor: "#fff",
      pointBorderWidth: 2,
    });
  }
  
  if (previousWeekDataVisible) {
    datasets.push({
      label: "Previous Week",
      data: [6450, 7220, 8100, 6980, 7850, 8735, 8900],
      borderColor: "#666",
      backgroundColor: "rgba(102, 102, 102, 0.05)",
      borderWidth: 3,
      tension: 0.4,
      fill: true,
      pointRadius: 6,
      pointHoverRadius: 8,
      pointBackgroundColor: "#666",
      pointBorderColor: "#fff",
      pointBorderWidth: 2,
      borderDash: [5, 5],
    });
  }
  weeklyChart = new Chart(ctx, {
    type: "line",
    data: {
      labels: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
      datasets: datasets,
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      resizeDelay: 0,
      interaction: {
        intersect: false,
        mode: "index",
      },
      layout: {
        padding: 0
      },
      plugins: {
        legend: {
          display: false,
        },
        tooltip: {
          backgroundColor: getComputedStyle(document.documentElement).getPropertyValue('--bg-secondary').trim(),
          titleColor: getComputedStyle(document.documentElement).getPropertyValue('--text-primary').trim(),
          bodyColor: getComputedStyle(document.documentElement).getPropertyValue('--text-secondary').trim(),
          borderColor: getComputedStyle(document.documentElement).getPropertyValue('--border-light').trim(),
          borderWidth: 1,
          padding: 12,
          displayColors: true,
          callbacks: {
            label: function (context) {
              let label = context.dataset.label || "";
              if (label) {
                label += ": ";
              }
              label += "$" + context.parsed.y.toLocaleString();
              return label;
            },
          },
        },
      },
      scales: {
        y: {
          beginAtZero: true,
          grid: {
            color: getComputedStyle(document.documentElement).getPropertyValue('--border-color').trim(),
            drawBorder: false,
          },
          ticks: {
            color: getComputedStyle(document.documentElement).getPropertyValue('--text-muted').trim(),
            callback: function (value) {
              return "$" + (value / 1000).toFixed(0) + "k";
            },
          },
        },
        x: {
          grid: {
            display: false,
          },
          ticks: {
            color: getComputedStyle(document.documentElement).getPropertyValue('--text-muted').trim(),
          },
        },
      },
    },
  });
}

// ===========================
// 12. HOURLY CHART WITH DATE FILTER (UPDATED WITH RESIZE DELAY)
// ===========================
function updateHourlyData() {
  const selectedDate = document.getElementById("drillDownDate").value;
  const dateObj = new Date(selectedDate);
  const formattedDate = dateObj.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
  const subtitle = document.getElementById("hourlyChartSubtitle");
  if (subtitle) {
    subtitle.textContent = `Sales distribution for ${formattedDate}`;
  }
  initializeHourlyChart();
  updateHourlyTable(selectedDate);
  showToast(`Viewing hourly data for ${formattedDate}`);
}

function initializeHourlyChart() {
  const ctx = document.getElementById("hourlySalesChart");
  if (!ctx) return;
  if (hourlyChart) {
    hourlyChart.destroy();
  }
  const selectedDate = document.getElementById("drillDownDate")?.value || "2025-10-07";
  const data = hourlyDataByDate[selectedDate] || hourlyDataByDate["2025-10-07"];
  hourlyChart = new Chart(ctx, {
    type: "bar",
    data: {
      labels: data.labels,
      datasets: [
        {
          label: "Sales",
          data: data.sales,
          backgroundColor: getComputedStyle(document.documentElement).getPropertyValue('--primary-color').trim(),
          borderRadius: 6,
          borderSkipped: false,
        },
      ],
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      resizeDelay: 0,
      layout: {
        padding: 0
      },
      plugins: {
        legend: {
          display: false,
        },
        tooltip: {
          backgroundColor: getComputedStyle(document.documentElement).getPropertyValue('--bg-secondary').trim(),
          titleColor: getComputedStyle(document.documentElement).getPropertyValue('--text-primary').trim(),
          bodyColor: getComputedStyle(document.documentElement).getPropertyValue('--text-secondary').trim(),
          borderColor: getComputedStyle(document.documentElement).getPropertyValue('--border-light').trim(),
          borderWidth: 1,
          padding: 12,
          callbacks: {
            label: function (context) {
              return "Sales: $" + context.parsed.y.toLocaleString();
            },
          },
        },
      },
      scales: {
        y: {
          beginAtZero: true,
          grid: {
            color: getComputedStyle(document.documentElement).getPropertyValue('--border-color').trim(),
            drawBorder: false,
          },
          ticks: {
            color: getComputedStyle(document.documentElement).getPropertyValue('--text-muted').trim(),
            callback: function (value) {
              return "$" + (value / 1000).toFixed(1) + "k";
            },
          },
        },
        x: {
          grid: {
            display: false,
          },
          ticks: {
            color: getComputedStyle(document.documentElement).getPropertyValue('--text-muted').trim(),
          },
        },
      },
    },
  });
}

function updateHourlyTable(date) {
  const data = hourlyDataByDate[date] || hourlyDataByDate["2025-10-07"];
  const tbody = document.getElementById("hourlyTableBody");
  if (!tbody) return;
  const maxSales = Math.max(...data.sales);
  let html = "";
  for (let i = 0; i < data.labels.length; i++) {
    const hourRange = `${data.labels[i]} - ${i < data.labels.length - 1 ? data.labels[i + 1] : '10pm'}`;
    const performance = (data.sales[i] / maxSales) * 100;
    const isHighlight = data.sales[i] === maxSales;
    html += `
      <tr ${isHighlight ? 'class="highlight-row"' : ''}>
        <td>${hourRange}</td>
        <td class="amount">$${data.sales[i].toLocaleString()}</td>
        <td>${data.orders[i]}</td>
        <td>$${data.avgOrder[i].toFixed(2)}</td>
        <td>${data.customers[i]}</td>
        <td>
          <div class="progress-bar">
            <div class="progress-fill" style="width: ${performance}%"></div>
          </div>
        </td>
      </tr>
    `;
  }
  tbody.innerHTML = html;
}

// ===========================
// 13. HORIZONTAL SCROLL INDICATOR FOR TABLES
// ===========================
function addScrollIndicators() {
  const tables = document.querySelectorAll(".table-card");
  tables.forEach(table => {
    const dataTable = table.querySelector(".data-table");
    if (dataTable && dataTable.scrollWidth > table.clientWidth) {
      const existingIndicator = table.querySelector(".scroll-indicator");
      if (existingIndicator) {
        existingIndicator.remove();
      }
      const indicator = document.createElement("div");
      indicator.className = "scroll-indicator";
      indicator.innerHTML = '<i class="fas fa-arrow-right"></i> Scroll for more';
      indicator.style.cssText = `
        text-align: center;
        padding: 8px;
        background: var(--primary-color);
        color: white;
        font-size: 12px;
        border-radius: 4px;
        margin-top: 8px;
      `;
      table.appendChild(indicator);
      table.addEventListener("scroll", () => {
        if (table.scrollLeft > 50) {
          indicator.style.display = "none";
        } else {
          indicator.style.display = "block";
        }
      });
    }
  });
}

// ===========================
// 14. DAILY FILTER FUNCTIONALITY
// ===========================
function filterDailyData() {
  const filterValue = document.getElementById("dailyFilterSelect")?.value;
  if (!filterValue) return;
  const rows = document.querySelectorAll("#dailySummaryTable tbody tr");
  rows.forEach(row => {
    let show = false;
    switch (filterValue) {
      case "all":
        show = true;
        break;
      case "weekdays":
        show = row.getAttribute("data-day-type") === "weekday";
        break;
      case "weekends":
        show = row.getAttribute("data-day-type") === "weekend";
        break;
      case "sunny":
        show = row.getAttribute("data-weather") === "sunny";
        break;
      case "rainy":
        show = row.getAttribute("data-weather") === "rainy";
        break;
      case "positive":
        show = row.getAttribute("data-impact") === "positive";
        break;
      case "negative":
        show = row.getAttribute("data-impact") === "negative";
        break;
    }
    row.style.display = show ? "" : "none";
  });
  if (filterValue !== "all") {
    const select = document.getElementById("dailyFilterSelect");
    showToast(`Filter applied: ${select.selectedOptions[0].text}`);
  }
}

function resetDailyFilter() {
  const select = document.getElementById("dailyFilterSelect");
  if (select) {
    select.value = "all";
    filterDailyData();
    showToast("Filter reset - showing all data");
  }
}

// ===========================
// 15. EXPORT FUNCTIONS
// ===========================
function exportWeeklyData() {
  try {
    const table = document.getElementById("weeklyComparisonTable");
    const wb = XLSX.utils.table_to_book(table, { sheet: "Weekly Comparison" });
    const filename = `Weekly_Sales_Comparison_${new Date().toISOString().split("T")[0]}.xlsx`;
    XLSX.writeFile(wb, filename);
    showToast("Weekly data exported successfully!");
  } catch (error) {
    console.error("Export error:", error);
    showToast("Error exporting data. Please try again.");
  }
}

function exportDailyData() {
  try {
    const table = document.getElementById("dailySummaryTable");
    const wb = XLSX.utils.table_to_book(table, { sheet: "Daily Summary" });
    const filename = `Daily_Sales_Summary_${new Date().toISOString().split("T")[0]}.xlsx`;
    XLSX.writeFile(wb, filename);
    showToast("Daily data exported successfully!");
  } catch (error) {
    console.error("Export error:", error);
    showToast("Error exporting data. Please try again.");
  }
}

function exportHourlyData() {
  try {
    const table = document.getElementById("hourlyDetailsTable");
    const wb = XLSX.utils.table_to_book(table, { sheet: "Hourly Details" });
    const filename = `Hourly_Sales_Details_${new Date().toISOString().split("T")[0]}.xlsx`;
    XLSX.writeFile(wb, filename);
    showToast("Hourly data exported successfully!");
  } catch (error) {
    console.error("Export error:", error);
    showToast("Error exporting data. Please try again.");
  }
}

// ===========================
// 16. UPDATE DASHBOARD DATA
// ===========================
function updateDashboardData(range, days) {
  console.log(`Updating dashboard for: ${range} (${days} days)`);
  showLoadingState();
  setTimeout(() => {
    updateKPICards(range, days);
    updateCharts(range, days);
    updateTableData(range, days);
    hideLoadingState();
    showToast(`Dashboard updated for ${selectedDateRangeText.textContent}`);
  }, 1000);
}

function updateKPICards(range, days) {
  const multiplier = days === "custom" ? 1 : (parseInt(days) || 7) / 7;
  const kpiValues = document.querySelectorAll(".kpi-value");
  const baseValues = [54280, 1284, 42.27, -4.2];
  kpiValues.forEach((el, index) => {
    if (index < 3) {
      const newValue = Math.round(baseValues[index] * multiplier);
      if (index === 2) {
        el.textContent = `$${newValue.toFixed(2)}`;
      } else if (index === 0) {
        el.textContent = `$${newValue.toLocaleString()}`;
      } else {
        el.textContent = newValue.toLocaleString();
      }
    }
  });
}

function updateCharts(range, days) {
  initializeWeeklyChart();
  initializeHourlyChart();
  console.log("Charts updated");
}

function updateTableData(range, days) {
  const tableRows = document.querySelectorAll("#dailySummaryTable tbody tr");
  if (days === "today") {
    tableRows.forEach((row, index) => {
      row.style.display = index === 0 ? "" : "none";
    });
  } else if (days === "yesterday") {
    tableRows.forEach((row, index) => {
      row.style.display = index === 1 ? "" : "none";
    });
  } else {
    tableRows.forEach((row) => (row.style.display = ""));
  }
}

// ===========================
// 17. CUSTOM DATE PICKER
// ===========================
function showCustomDatePicker() {
  const modal = document.createElement("div");
  modal.className = "custom-date-modal";
  modal.innerHTML = `
        <div class="custom-date-content">
            <h3>Select Custom Date Range</h3>
            <div class="date-inputs">
                <div class="date-input-group">
                    <label>Start Date</label>
                    <input type="date" id="startDate" value="${getDateString(-7)}">
                </div>
                <div class="date-input-group">
                    <label>End Date</label>
                    <input type="date" id="endDate" value="${getDateString(0)}">
                </div>
            </div>
            <div class="modal-actions">
                <button class="cancel-btn" onclick="closeCustomDatePicker()">Cancel</button>
                <button class="apply-btn" onclick="applyCustomDateRange()">Apply</button>
            </div>
        </div>
    `;
  document.body.appendChild(modal);
  const style = document.createElement("style");
  style.textContent = `
        .custom-date-modal {
            position: fixed;
            top: 0;
            left: 0;
            right: 0;
            bottom: 0;
            background-color: rgba(0, 0, 0, 0.7);
            display: flex;
            align-items: center;
            justify-content: center;
            z-index: 10000;
        }
        .custom-date-content {
            background-color: var(--bg-secondary);
            border: 1px solid var(--border-light);
            border-radius: 12px;
            padding: 30px;
            width: 400px;
            max-width: 90%;
        }
        .custom-date-content h3 {
            color: var(--text-primary);
            margin-bottom: 20px;
        }
        .date-inputs {
            display: flex;
            flex-direction: column;
            gap: 16px;
            margin-bottom: 24px;
        }
        .date-input-group label {
            display: block;
            color: var(--text-muted);
            font-size: 13px;
            margin-bottom: 8px;
        }
        .date-input-group input {
            width: 100%;
            padding: 12px;
            background-color: var(--bg-tertiary);
            border: 1px solid var(--border-light);
            border-radius: 6px;
            color: var(--text-primary);
            font-size: 14px;
        }
        .modal-actions {
            display: flex;
            gap: 12px;
            justify-content: flex-end;
        }
        .modal-actions button {
            padding: 10px 20px;
            border: none;
            border-radius: 6px;
            cursor: pointer;
            font-size: 14px;
            transition: all 0.3s;
        }
        .cancel-btn {
            background-color: var(--bg-tertiary);
            color: var(--text-primary);
        }
        .cancel-btn:hover {
            background-color: var(--bg-card);
        }
        .apply-btn {
            background-color: var(--primary-color);
            color: white;
        }
        .apply-btn:hover {
            background-color: var(--primary-dark);
        }
    `;
  document.head.appendChild(style);
}

function closeCustomDatePicker() {
  const modal = document.querySelector(".custom-date-modal");
  if (modal) modal.remove();
}

function applyCustomDateRange() {
  const startDate = document.getElementById("startDate").value;
  const endDate = document.getElementById("endDate").value;
  if (!startDate || !endDate) {
    alert("Please select both start and end dates");
    return;
  }
  if (new Date(startDate) > new Date(endDate)) {
    alert("Start date must be before end date");
    return;
  }
  const days = Math.ceil((new Date(endDate) - new Date(startDate)) / (1000 * 60 * 60 * 24));
  selectedDateRangeText.textContent = `${formatDate(startDate)} - ${formatDate(endDate)}`;
  updateDashboardData("custom", days);
  closeCustomDatePicker();
}

// ===========================
// 18. UTILITY FUNCTIONS
// ===========================
function getDateString(daysAgo) {
  const date = new Date();
  date.setDate(date.getDate() + daysAgo);
  return date.toISOString().split("T")[0];
}

function formatDate(dateString) {
  const date = new Date(dateString);
  return date.toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
}

function showLoadingState() {
  const sections = document.querySelectorAll(".dashboard-section");
  sections.forEach((section) => {
    section.style.opacity = "0.5";
    section.style.pointerEvents = "none";
  });
}

function hideLoadingState() {
  const sections = document.querySelectorAll(".dashboard-section");
  sections.forEach((section) => {
    section.style.opacity = "1";
    section.style.pointerEvents = "auto";
  });
}

function showToast(message) {
  const existingToasts = document.querySelectorAll(".toast-notification");
  existingToasts.forEach(toast => toast.remove());
  const toast = document.createElement("div");
  toast.className = "toast-notification";
  toast.textContent = message;
  toast.style.cssText = `
        position: fixed;
        bottom: 30px;
        right: 30px;
        background-color: var(--primary-color);
        color: white;
        padding: 16px 24px;
        border-radius: 8px;
        box-shadow: 0 4px 12px rgba(0, 0, 0, 0.3);
        z-index: 10000;
        animation: slideIn 0.3s ease;
        max-width: 300px;
        word-wrap: break-word;
    `;
  document.body.appendChild(toast);
  setTimeout(() => {
    toast.style.animation = "slideOut 0.3s ease";
    setTimeout(() => toast.remove(), 300);
  }, 3000);
}

function debounce(func, wait) {
  let timeout;
  return function executedFunction(...args) {
    const later = () => {
      clearTimeout(timeout);
      func(...args);
    };
    clearTimeout(timeout);
    timeout = setTimeout(later, wait);
  };
}

// ===========================
// 19. DRILL-DOWN FUNCTIONALITY
// ===========================
function showDrillDown(date) {
  const drillDownSection = document.getElementById("drilldown");
  const drillDownDate = document.getElementById("drillDownDate");
  if (drillDownDate) {
    drillDownDate.value = date;
    updateHourlyData();
  }
  const headerOffset = window.innerWidth <= 768 ? 70 : 90;
  const elementPosition = drillDownSection.getBoundingClientRect().top;
  const offsetPosition = elementPosition + window.pageYOffset - headerOffset;
  window.scrollTo({
    top: offsetPosition,
    behavior: "smooth",
  });
  drillDownSection.style.boxShadow = "0 0 0 3px rgba(74, 158, 255, 0.5)";
  setTimeout(() => {
    drillDownSection.style.boxShadow = "";
  }, 2000);
}

// ===========================
// 20. CLOSE DROPDOWNS ON OUTSIDE CLICK
// ===========================
document.addEventListener("click", function (e) {
  const searchBox = document.querySelector(".search-box");
  if (!e.target.closest(".notification-btn") && !e.target.closest(".notification-dropdown")) {
    notificationDropdown.classList.remove("active");
  }
  if (!e.target.closest(".user-profile") && !e.target.closest(".user-dropdown")) {
    userDropdown.classList.remove("active");
    userProfile.classList.remove("active");
  }
  if (!e.target.closest(".date-range-picker")) {
    dateDropdown.classList.remove("active");
  }
  if (!e.target.closest(".theme-selector")) {
    themeDropdown.classList.remove("active");
  }
  if (!e.target.closest(".search-box") && !e.target.closest(".mobile-search-toggle")) {
    if (searchBox) {
      searchBox.classList.remove("mobile-active");
    }
  }
  if (!searchInput.contains(e.target) && !searchResults.contains(e.target)) {
    searchResults.classList.remove("active");
  }
});

// ===========================
// 21. KEYBOARD SHORTCUTS
// ===========================
document.addEventListener("keydown", function (e) {
  if ((e.ctrlKey || e.metaKey) && e.key === "k") {
    e.preventDefault();
    searchInput.focus();
  }
  if (e.key === "Escape") {
    notificationDropdown.classList.remove("active");
    userDropdown.classList.remove("active");
    userProfile.classList.remove("active");
    dateDropdown.classList.remove("active");
    searchResults.classList.remove("active");
    themeDropdown.classList.remove("active");
    const searchBox = document.querySelector(".search-box");
    if (searchBox) {
      searchBox.classList.remove("mobile-active");
    }
    closeCustomDatePicker();
  }
});

// ===========================
// 22. RESPONSIVE CHART RESIZE & REPOSITION DROPDOWNS
// ===========================
let resizeTimeout;
window.addEventListener("resize", () => {
  clearTimeout(resizeTimeout);
  resizeTimeout = setTimeout(() => {
    if (weeklyChart) {
      weeklyChart.resize();
    }
    if (hourlyChart) {
      hourlyChart.resize();
    }
    if (themeDropdown && themeDropdown.classList.contains("active")) {
      positionDropdown(themeBtn, themeDropdown);
    }
    if (notificationDropdown && notificationDropdown.classList.contains("active")) {
      positionDropdown(notificationBtn, notificationDropdown);
    }
    if (userDropdown && userDropdown.classList.contains("active")) {
      positionDropdown(userProfile, userDropdown);
    }
    if (dateDropdown && dateDropdown.classList.contains("active")) {
      positionDropdown(dateRangeBtn, dateDropdown);
    }
    addScrollIndicators();
    const searchToggle = document.querySelector(".mobile-search-toggle");
    if (window.innerWidth > 768 && searchToggle) {
      searchToggle.remove();
    } else if (window.innerWidth <= 768 && !searchToggle) {
      addMobileSearchToggle();
    }
  }, 250);
});

// ===========================
// 23. INITIALIZE ON LOAD
// ===========================
document.addEventListener("DOMContentLoaded", function () {
  console.log("Dashboard initialized");
  initializeWeeklyChart();
  initializeHourlyChart();
  updateHourlyTable("2025-10-07");
  updateDashboardData(currentDateRange, currentDays);
  setTimeout(addScrollIndicators, 1000);
  addMobileSearchToggle();
  const animationStyle = document.createElement("style");
  animationStyle.textContent = `
        @keyframes slideIn {
            from { transform: translateX(100%); opacity: 0; }
            to { transform: translateX(0); opacity: 1; }
        }
        @keyframes slideOut {
            from { transform: translateX(0); opacity: 1; }
            to { transform: translateX(100%); opacity: 0; }
        }
    `;
  document.head.appendChild(animationStyle);
});
