// Smooth scroll to contact section
function scrollToContact() {
    document.getElementById('contact').scrollIntoView({ behavior: 'smooth' });
}

// Handle form submission
document.getElementById('messageForm').addEventListener('submit', async (e) => {
    e.preventDefault();

    const name = document.getElementById('name').value;
    const email = document.getElementById('email').value;
    const message = document.getElementById('message').value;

    // メッセージをサーバーに送信
    try {
        const response = await fetch('/api/send-message', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({
                name: name,
                email: email,
                message: message
            })
        });

        if (response.ok) {
            // 成功メッセージを表示
            document.getElementById('successMessage').style.display = 'block';
            
            // フォームをリセット
            document.getElementById('messageForm').reset();
            
            // 3秒後にメッセージを非表示
            setTimeout(() => {
                document.getElementById('successMessage').style.display = 'none';
            }, 3000);
        } else {
            alert('エラーが発生しました。もう一度お試しください。');
        }
    } catch (error) {
        console.error('Error:', error);
        alert('メッセージ送信に失敗しました。');
    }
}
);

// スクロール時のアニメーション
window.addEventListener('scroll', () => {
    const navbar = document.querySelector('.navbar');
    if (window.scrollY > 0) {
        navbar.style.boxShadow = '0 5px 20px rgba(0, 0, 0, 0.15)';
    } else {
        navbar.style.boxShadow = '0 2px 10px rgba(0, 0, 0, 0.1)';
    }
});

console.log('FUMA Official Fan Site loaded successfully!');