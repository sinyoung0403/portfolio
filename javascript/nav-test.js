// 네비게이션 파일을 불러오는 함수
function loadNavbar() {
  fetch('nav.html', { cache: 'force-cache' })  // 캐시된 파일을 우선적으로 사용
  .then(response => response.text())
  .then(data => {
    document.getElementById('nav-header').innerHTML = data;
                })
  .catch(error => console.error('Error loading navigation:', error));
}

// 페이지 로드 시 네비게이션을 동적으로 삽입
window.onload = loadNavbar;



// 버튼요소 실행
document.getElementById("contact_btn").addEventListener("click", function() {
  window.location.href = "/contact.html";
});