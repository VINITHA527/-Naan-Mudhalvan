// Initialize EmailJS
emailjs.init("YOUR_USER_ID"); // Replace with your EmailJS user ID

const form = document.getElementById('reminderForm');
const status = document.getElementById('status');

form.addEventListener('submit', function(e) {
    e.preventDefault();

    const email = document.getElementById('email').value;
    const subject = document.getElementById('subject').value;
    const message = document.getElementById('message').value;
    const datetime = new Date(document.getElementById('datetime').value);
    const now = new Date();

    const delay = datetime - now;

    if (delay <= 0) {
        status.innerText = "Please select a future date & time!";
        status.style.color = "red";
        return;
    }

    status.innerText = "Reminder set successfully!";
    status.style.color = "green";

    setTimeout(() => {
        sendEmail(email, subject, message);
    }, delay);
});

function sendEmail(email, subject, message) {
    const templateParams = {
        to_email: email,
        subject: subject,
        message: message
    };

    emailjs.send('YOUR_SERVICE_ID', 'YOUR_TEMPLATE_ID', templateParams)
        .then(function(response) {
            alert('Reminder email sent successfully!');
        }, function(error) {
            alert('Failed to send email: ' + JSON.stringify(error));
        });
}
