document.addEventListener('DOMContentLoaded', function() {

    const nameInput = document.getElementById('name-input');
    const generateBtn = document.getElementById('generate-btn');
    const wishResultDiv = document.getElementById('wish-result');

    // Mảng lời chúc thân thiện, ấm áp dành cho em gái/bạn bè
    const wishes = [
        "Chúc {name} ngày 20/10 luôn vui vẻ, xinh đẹp và nhận được thật nhiều quà nhó. Mãi đáng yêu!",
        "Nhân ngày 20/10, chúc {name} luôn mạnh khỏe, tự tin và tỏa sáng theo cách riêng của mình. Cứ làm những điều bạn thích nhó!",
        "Gửi {name}, chúc bạn có một ngày lễ thật ý nghĩa, tràn ngập tiếng cười và niềm vui bên những người thân yêu.",
        "Chúc bạn {name} một ngày 20/10 thật nhiều năng lượng tích cực. Hãy luôn yêu đời và theo đuổi đam mê của mình nha!",
        "Happy Women's Day! Chúc {name} luôn là một bông hoa rạng rỡ, nhiều thành công trong cuộc sống và đạt được mọi ước mơ của mình.",
        "20/10 vui vẻ nha {name}! Mong mọi điều tốt đẹp và may mắn nhất sẽ đến với bạn, không chỉ hôm nay mà còn mỗi ngày."
    ];

    function generateWish() {
        const name = nameInput.value.trim();

        if (name === "") {
            alert("Chưa nhập tên kìa!");
            return;
        }

        const randomIndex = Math.floor(Math.random() * wishes.length);
        const randomWishTemplate = wishes[randomIndex];
        const finalWish = randomWishTemplate.replace(/{name}/g, `<strong>${name}</strong>`);

        wishResultDiv.innerHTML = finalWish;
        
        wishResultDiv.style.display = 'block';
        setTimeout(() => {
            wishResultDiv.classList.remove('hidden');
        }, 10);
    }

    generateBtn.addEventListener('click', generateWish);

    // Thêm sự kiện nhấn Enter
    nameInput.addEventListener('keyup', function(event) {
        if (event.key === 'Enter') {
            generateWish();
        }
    });

});
