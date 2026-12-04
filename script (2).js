// Cart
        var cart = [];

        // Get the elements from HTML
        var addButtons = document.querySelectorAll(".add-btn");
        var navButtons = document.querySelectorAll(".nav-btn");
        var orderItems = document.getElementById("order-items");
        var subtotalText = document.getElementById("subtotal");
        var totalText = document.getElementById("total");
        var clearButton = document.getElementById("clear-btn");
        var checkoutButton = document.getElementById("checkout-btn");

        // Add buttons
        for (var i = 0; i < addButtons.length; i++) {
            addButtons[i].onclick = function () {
                var item = this.closest(".menu-item");
                var name = item.getAttribute("data-name");
                var price = Number(item.getAttribute("data-price"));
                addItem(name, price);
            };
        }

        // Add item to cart
        function addItem(name, price) {
            var found = false;

            // Check if the item is already in the cart
            for (var i = 0; i < cart.length; i++) {
                if (cart[i].name == name) {
                    cart[i].qty = cart[i].qty + 1;
                    found = true;
                }
            }

            // If not found, add it
            if (found == false) {
                cart.push({ name: name, price: price, qty: 1 });
            }

            showCart();
        }

        // Remove one item from cart
        function removeItem(number) {
            if (cart[number].qty > 1) {
                cart[number].qty = cart[number].qty - 1;
            } else {
                cart.splice(number, 1);
            }

            showCart();
        }

        // Show the cart on the page
        function showCart() {
            var subtotal = 0;
            var output = "";

            for (var i = 0; i < cart.length; i++) {
                var itemTotal = cart[i].price * cart[i].qty;
                subtotal = subtotal + itemTotal;

                output = output + "<div class='order-item-row'>";
                output = output + "<span>" + cart[i].name + " × " + cart[i].qty + "</span>";
                output = output + "<span>$" + itemTotal.toFixed(2) + "</span>";
                output = output + "<button class='remove-btn' onclick='removeItem(" + i + ")'>×</button>";
                output = output + "</div>";
            }

            if (cart.length == 0) {
                output = "<p class='empty-text'>Your cart is empty</p>";
            }

            orderItems.innerHTML = output;
            subtotalText.innerHTML = "$" + subtotal.toFixed(2);
            totalText.innerHTML = "$" + subtotal.toFixed(2);
        }

        // Clear button
        clearButton.onclick = function () {
            var answer = confirm("Clear your order?");

            if (answer == true) {
                cart = [];
                showCart();
            }
        };

        // Checkout button
        checkoutButton.onclick = function () {
            if (cart.length == 0) {
                alert("Your cart is empty!");
            } else {
                alert("Thank you for your order!\nTotal: " + totalText.innerHTML + "\n\n감사합니다! 🎉");
            }
        };

        // Navigation buttons (design only)
        for (var i = 0; i < navButtons.length; i++) {
            navButtons[i].onclick = function () {
                for (var j = 0; j < navButtons.length; j++) {
                    navButtons[j].classList.remove("active");
                }
                this.classList.add("active");
            };
        }