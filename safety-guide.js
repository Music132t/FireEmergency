
// SELECT ALL FAQ ITEMS
const faqItems = document.querySelectorAll(".faq-item");


// OPEN AND CLOSE FAQ
faqItems.forEach(function(item) {

    const question = item.querySelector(".faq-question");

    question.addEventListener("click", function() {

        const isOpen = item.classList.contains("open");

        // Close all FAQ items
        faqItems.forEach(function(faq) {

            faq.classList.remove("open");

            faq.querySelector(".faq-question")
                .setAttribute("aria-expanded", "false");

        });

        // Open selected FAQ
        if (!isOpen) {

            item.classList.add("open");

            question.setAttribute("aria-expanded", "true");

        }

    });

});
