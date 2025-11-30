document.getElementById('clickMeBtn').addEventListener('click', function() {
    const messageElement = document.getElementById('message');
    messageElement.textContent = 'Success! JavaScript is working correctly.';
    console.log('Button clicked!');
});
