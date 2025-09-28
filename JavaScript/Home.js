function showSidebar(){
    const sidebar = document.querySelector('.sidebar');
    sidebar.style.display = 'flex';
}

function hideSidebar(){
    const sidebar = document.querySelector('.sidebar');
    sidebar.style.display = 'none';
}

function toggleFaqContent(event){
    const allHeaders = document.querySelectorAll('.faq-header');
    const allContents = document.querySelectorAll('.faq-content');

    allHeaders.forEach(header =>{
        if (header !== event) {
            header.classList.remove('active');
        }
    });

    allContents.forEach(content => {
        if (content !== event.nextElementSibling){
            content.style.display = 'none';
        }
    });

    const content = event.nextElementSibling;
    content.style.display = content.style.display === 'block' ? 'none' : 'block';
    event.classList.toggle('active');
}