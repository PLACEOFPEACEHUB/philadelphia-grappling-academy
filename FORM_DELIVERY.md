# Form Delivery: Philadelphia Grappling Academy Visit Form

Elevation pass, 2026 12 19. This document records exactly how the free class visit form delivers, what was tested, and the one step that remains.

## The route

1. A visitor submits the form on philadelphiagrapplingacademy.com (or the GitHub Pages preview of the same build).
2. The page sends the fields as JSON by POST to the FormSubmit address endpoint for the academy inbox: https://formsubmit.co/ajax/train@philadelphiagrapplingacademy.com
   FormSubmit is an address based form backend. It needs no account, no password, and no API key. The address in the endpoint is the destination inbox.
3. FormSubmit delivers a formatted table email of the submission to train@philadelphiagrapplingacademy.com, with the subject "Free class request from the Philadelphia Grappling Academy website" and the visitor's own email set as the sender, so a reply goes straight to the visitor.
4. Porkbun's free email forwarding for the domain carries train@philadelphiagrapplingacademy.com to placeofpeacellc56@gmail.com. The forwarding record itself is being set in a separate browser task that owns the Porkbun session; it is not set by this site build.
5. Spam controls on the route: FormSubmit captcha is disabled for the AJAX endpoint (the endpoint requires this setting to answer in JSON), a hidden honeypot field named _honey is present in both the AJAX payload and the no JavaScript fallback, and the form's own required field validation runs before anything is sent.

## What the visitor sees

- Invalid submission (missing name, bad email, unchosen selects): an inline error naming what to complete. Nothing is sent.
- While sending: the button disables and reads "Sending your request", so a double submit is impossible.
- On success: a confirmation panel headed "Request sent" with the visitor's first name, the program and class they chose, and the email the academy will reply to. The form then clears.
- On any send failure: an inline error that gives the training location phone number, (215) 980 8400, and asks the visitor to mention Philadelphia Grappling Academy and the class they chose. Their typed entries stay in the form.
- With JavaScript disabled: the form posts natively to https://formsubmit.co/train@philadelphiagrapplingacademy.com with the same subject, table template, captcha, and honeypot settings as hidden fields, and FormSubmit answers with its own confirmation page.

## What was tested, and how

Tested in a real Chrome browser (headless Chrome 159) against the exact production files, with every request to formsubmit.co intercepted and answered locally, so no real lead was sent and no activation email was triggered:

- Empty form submit: the validation error appeared and zero requests were made to the endpoint.
- Fully valid submit: exactly one POST to https://formsubmit.co/ajax/train@philadelphiagrapplingacademy.com carrying JSON with name, email, phone, who, program, preferred_class, message, _subject, _template set to table, _captcha set to false, and _honey empty.
- The success panel rendered with the test visitor's name, program, class, and email correctly interpolated, and the submit button returned to its normal state.
- The failure path was exercised in an earlier run of the same harness, where the endpoint request failed at the network layer: the form showed the phone fallback error and re-enabled the button.

## The one remaining step: activation

FormSubmit activates a destination address on its first real submission: it emails an activation link to train@philadelphiagrapplingacademy.com, and submissions are held until that link is clicked once. This build did not trigger it, because triggering it means sending a real submission, and clicking email links is the owner's step, not the agent's.

Activation completes in this order:

1. The Porkbun forwarding for train@philadelphiagrapplingacademy.com must be live first (separate browser task), so the activation email reaches placeofpeacellc56@gmail.com.
2. The owner (or the parent agent on his word) makes one real submission through the live form, for example a test booking in his own name.
3. The activation email arrives in his Gmail. He clicks the FormSubmit activation link inside it. From that moment every form submission delivers to the same inbox with no further setup.

Until activation is clicked, the form is wired and live but FormSubmit will hold deliveries at its door. That is the single step standing between this build and end to end lead delivery, and it is named here rather than hidden.
