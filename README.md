# Ishtiaque Ahmed — Personal Introduction Card

A responsive, animated personal introduction and digital business card built with **HTML, CSS, and Vanilla JavaScript**. Share your profile, professional background, and contact links in one place.

## 🌐 Live Website

<p align="center">
  <a href="https://ahmednayeem.vercel.app/" target="_blank">
    <img src="https://img.shields.io/badge/Visit%20Live%20Website-00C853?style=for-the-badge&logo=vercel&logoColor=white" alt="Visit Live Website">
  </a>
</p>

**Website:** https://ahmednayeem.vercel.app


<h2 align="center">📸 Website Screenshots</h2>

<table>
  <tr>
    <td align="center" width="33%">
      <img src="main.png"
           alt="Main Page"
           width="100%">
      <br>
      <b>Main Page</b>
    </td>
    <td align="center" width="33%">
      <img src="contact.png"
           alt="Contact Details Page"
           width="100%">
      <br>
      <b>Contact Details Page</b>
    </td>
    <td align="center" width="33%">
      <img src="adminportal.png"
           alt="Admin Portal Page"
           width="100%">
      <br>
      <b>Admin Portal Page</b>
    </td>
  </tr>
</table>


## ✨ Features

- Animated two-page introduction and contact-card layout
- Responsive design for desktop and mobile devices
- Animated typewriter effect for professional roles
- 3D-style profile presentation with orbiting technology badges
- Profile image interaction with Instagram screenshot preview
- Contact links for Telegram, Email, WhatsApp, Phone, and GitHub
- CV download link
- Keyboard navigation and touch-swipe navigation
- Admin panel to update profile text, contact links, images, and CV
- Browser local storage to retain admin changes on the same browser

## 🧰 Built With

- HTML5
- CSS3
- Vanilla JavaScript
- Browser Local Storage
- Vercel (deployment)

## 📱 Use as an NFC Digital Business Card

This website can be shared through an NFC card:

1. Get an NFC card such as an NTAG213 card.
2. Open an NFC-writing app, such as NFC Tools.
3. Add a URL/URI record.
4. Enter `https://ahmednayeem.vercel.app/`.
5. Write the record to the NFC card.
6. Tap the card with a compatible smartphone to open the introduction website.

The NFC card stores the website URL; the website itself remains hosted online.

## 🚀 Run Locally

1. Clone or download this repository.
2. Open the project folder.
3. Open `index.html` in a modern browser.

No package installation or build command is required for the static website.

## ⚙️ Customize

You can update the default profile information and contact details in `script.js`, inside the `DEFAULT_DATA` object.

You can also use the Admin Portal in the website to update supported content from the browser.

**Important security note:** The current admin password and admin logic run in client-side JavaScript, and changes are stored in that browser's local storage. This is suitable for a personal demo, but it is not secure authentication or shared cloud storage. Do not use it to protect sensitive information.

## 📂 Project Structure

```text
project/
│
├── index.html
├── style.css
├── script.js
│
├── main.webp
├── contact.webp
├── adminportal.webp
│
├── my_Photo.jpg
├── instagram.jpg
└── Ishtiaque_Ahmed_CV.pdf
```

Your actual filenames may differ. Keep the image and CV filenames/paths consistent with the values configured in `script.js`.

## 👤 Developer

**Ishtiaque Ahmed**

Daffodil International University

AI Engineer | Web Application Developer | Python & JavaScript Enthusiast

- **GitHub:** https://github.com/nayeem-diu
- **Telegram:** https://t.me/ahmed_nayeem
- **Email:** info.ishtiaque@gmail.com
