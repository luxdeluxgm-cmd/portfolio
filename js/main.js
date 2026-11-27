(function () {
    const isEn = document.documentElement.lang === 'en';
    const copy = isEn
        ? {
              copied: 'Copied!',
              sending: 'Sending...',
              sent: 'Message Sent!',
              error: 'Error. Try again.',
          }
        : {
              copied: 'Skopiowano!',
              sending: 'Wysyłanie...',
              sent: 'Wiadomość wysłana!',
              error: 'Błąd. Spróbuj ponownie.',
          };

    // Email copy button
    const emailGridText = document.getElementById('email-grid-text');
    const defaultEmailText = emailGridText ? emailGridText.textContent.trim() : '';
    let copyTimer = null;

    window.copyEmail = function copyEmail() {
        const contactEmail = 'dev@jantokarzewski.pl';

        if (navigator.clipboard && window.isSecureContext) {
            navigator.clipboard.writeText(contactEmail).then(() => {
                if (!emailGridText) return;
                if (copyTimer) clearTimeout(copyTimer);
                emailGridText.textContent = copy.copied;
                copyTimer = setTimeout(() => {
                    emailGridText.textContent = defaultEmailText;
                    copyTimer = null;
                }, 2000);
            }).catch(() => {
                window.location.href = `mailto:${contactEmail}`;
            });
        } else {
            window.location.href = `mailto:${contactEmail}`;
        }
    };

    // Contact form (uses each page's own form action URL)
    const contactForm = document.getElementById('contact-form');
    const submitBtn = document.getElementById('submit-btn');

    if (contactForm && submitBtn) {
        const defaultBtnText = submitBtn.textContent.trim();
        let resetTimer = null;
        let sentState = false;

        function resetSubmitButton() {
            sentState = false;
            submitBtn.disabled = false;
            submitBtn.textContent = defaultBtnText;
            submitBtn.classList.remove('bg-textMain', 'pointer-events-none');
            submitBtn.classList.add(
                'bg-accent',
                'lg:hover:bg-textMain',
                'lg:hover:text-white',
                'active:bg-textMain',
                'active:text-white'
            );
            resetTimer = null;
        }

        contactForm.addEventListener('input', function () {
            if (sentState) {
                if (resetTimer) clearTimeout(resetTimer);
                resetSubmitButton();
            }
        });

        contactForm.addEventListener('submit', async function (e) {
            e.preventDefault();

            if (resetTimer) clearTimeout(resetTimer);
            sentState = false;
            submitBtn.disabled = true;
            submitBtn.textContent = copy.sending;

            const formData = new FormData(contactForm);

            try {
                const response = await fetch(contactForm.action, {
                    method: contactForm.method,
                    body: formData,
                    headers: {
                        Accept: 'application/json',
                    },
                });

                if (response.ok) {
                    sentState = true;
                    submitBtn.textContent = copy.sent;
                    submitBtn.classList.remove(
                        'bg-accent',
                        'lg:hover:bg-textMain',
                        'lg:hover:text-white',
                        'active:bg-textMain',
                        'active:text-white'
                    );
                    submitBtn.classList.add('bg-textMain', 'text-white', 'pointer-events-none');
                    contactForm.reset();
                    resetTimer = setTimeout(resetSubmitButton, 5000);
                } else {
                    submitBtn.disabled = false;
                    submitBtn.textContent = copy.error;
                    resetTimer = setTimeout(() => {
                        submitBtn.textContent = defaultBtnText;
                        resetTimer = null;
                    }, 3000);
                }
            } catch (error) {
                submitBtn.disabled = false;
                submitBtn.textContent = copy.error;
                resetTimer = setTimeout(() => {
                    submitBtn.textContent = defaultBtnText;
                    resetTimer = null;
                }, 3000);
            }
        });
    }

    // Floating contact button (phones only)
    const fab = document.getElementById('fab');
    if (fab) {
        let far = window.scrollY > 400;
        const seen = [];
        function upd() {
            fab.classList.toggle('is-hidden', !far || seen.length > 0);
        }
        window.addEventListener(
            'scroll',
            function () {
                far = window.scrollY > 400;
                upd();
            },
            { passive: true }
        );
        if ('IntersectionObserver' in window) {
            const io = new IntersectionObserver(function (entries) {
                entries.forEach(function (entry) {
                    const i = seen.indexOf(entry.target);
                    if (entry.isIntersecting && i < 0) seen.push(entry.target);
                    if (!entry.isIntersecting && i >= 0) seen.splice(i, 1);
                });
                upd();
            });
            const contact = document.getElementById('contact');
            const footer = document.querySelector('footer');
            if (contact) io.observe(contact);
            if (footer) io.observe(footer);
        }
        upd();
    }
})();
