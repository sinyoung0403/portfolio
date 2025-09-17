function loadNavbar() {
  fetch('nav.html', { cache: 'force-cache' })
    .then(response => response.text())
    .then(data => {
      document.getElementById('nav-header').innerHTML = data;
      // 스타일 적용 확인
      console.log('Navigation loaded and inserted.');
    })
    .catch(error => console.error('Error loading navigation:', error));
}

window.onload = loadNavbar;



// 버튼요소 실행
document.getElementById("contact_btn").addEventListener("click", function() {
  window.location.href = "/contact.html";
});