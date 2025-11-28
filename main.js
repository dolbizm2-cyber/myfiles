// === Fancybox ===
// Fancybox.bind("[data-fancybox]", {});
//
//
// const swiper = new Swiper('.swiper', {
//     loop: true,
//     autoplay: { delay: 3000 },
//     pagination: { el: '.swiper-pagination', clickable: true },
//     navigation: { nextEl: '.swiper-button-next', prevEl: '.swiper-button-prev' },
// });

// === Mobile Menu Toggle ===
document.getElementById('mobileMenuButton')?.addEventListener('click', () => {
    document.getElementById('mobileMenu').classList.remove('hidden');
});
document.getElementById('closeMobileMenu')?.addEventListener('click', () => {
    document.getElementById('mobileMenu').classList.add('hidden');
});

// === Quick Order Modal ===
function openQuickOrderModal(productTitle, productCode) {
    document.getElementById('quickOrderModal').classList.remove('hidden');
}
document.getElementById('closeQuickOrderModal')?.addEventListener('click', () => {
    document.getElementById('quickOrderModal').classList.add('hidden');
});

// === Toast ===
function showToast(message) {
    const toast = document.createElement("div");
    toast.className = "bg-green-500 text-white px-4 py-2 rounded shadow-md animate-fade-in";
    toast.innerText = message;
    document.getElementById("toastContainer").appendChild(toast);
    setTimeout(() => {
        toast.classList.add("animate-fade-out");
        setTimeout(() => toast.remove(), 500);
    }, 3000);
}

// === Cart Counter with localStorage ===
$(document).ready(function () {
    let current = localStorage.getItem("cartCount");
    if (current === null) {
        current = 0;
        localStorage.setItem("cartCount", current);
    }
    $("#cartCount").text(current);
});

$(".addcart").click(function (e) {
    e.preventDefault();
    var url = $(this).data("url");
    var id = $(this).data("id");




    $.ajax({
        url: url,
        data: { id: id },
        type: "GET",
        success: function () {
            let current = localStorage.getItem("cartCount");
            current = current ? parseInt(current) : 0;
            current += 1;
            localStorage.setItem("cartCount", current);
            $("#cartCount").text(current);
            showToast("Товар добавлен в корзину 🛒");
        },
        error: function () {
            alert("Error");
        }
    });
});




// $(".plus").click(function (e) {
//     e.preventDefault();
//     var url = $(this).data("url");
//     var id = $(this).data("id");
//
//
//
//     $.ajax({
//         url: url,
//         data: { id: id },
//         type: "GET",
//         success: function () {
//             // let current = localStorage.getItem("cartCount");
//             // current = current ? parseInt(current) : 0;
//             // current += 1;
//             // localStorage.setItem("cartCount", current);
//             // $("#cartCount").text(current);
//             // showToast("Товар добавлен в корзину 🛒");
//
//
//         },
//         error: function () {
//             alert("Error");
//         }
//     });
// });

$(".category-link").click(function (e) {
    e.preventDefault();
    var url = $(this).data("url");
    var id = $(this).data("id");


    $.ajax({
        url: url,
        data: {id:id},
        type: "GET",

        success: function (data) {
          //  $("#products").html(data.html);

           $(".hide-product").hide();
           $("#productsContainer").html(data).hide().fadeIn(1000);


        },
        error: function () {
            alert("Ошибка загрузки категорий");
        }
    });
});
// document.addEventListener("DOMContentLoaded", () => {
//     const modal = document.getElementById("oneClickModal");
//     const closeModal = document.getElementById("closeModal");
//     const productText = document.getElementById("modalProduct");
//
//     document.querySelectorAll(".one-click").forEach(btn => {
//         btn.addEventListener("click", () => {
//             const title = btn.getAttribute("data-title");
//             productText.textContent = "Товар: " + title;
//             modal.classList.remove("hidden");
//         });
//     });
//
//     closeModal.addEventListener("click", () => {
//         modal.classList.add("hidden");
//     });
//
//     modal.addEventListener("click", (e) => {
//         if (e.target === modal) {
//             modal.classList.add("hidden");
//         }
//     });
// });

//
