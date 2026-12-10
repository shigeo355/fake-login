document.addEventListener("DOMContentLoaded", () => {
    const roleButtons = document.querySelectorAll(".role-option");
    const loginRole = document.getElementById("loginRole");
    const loginForm = document.getElementById("loginForm");
    const loginStatus = document.getElementById("loginStatus");
    const userId = document.getElementById("userId");
    const password = document.getElementById("password");

    // Chọn Personal hoặc Administrator
    roleButtons.forEach(button => {
        button.addEventListener("click", () => {
            roleButtons.forEach(btn => {
                btn.classList.remove("active");
            });

            button.classList.add("active");
            loginRole.value = button.dataset.role;
        });
    });

    // Xử lý nút Sign in and log activity
    loginForm.addEventListener("submit", async (event) => {
        event.preventDefault();

        loginStatus.textContent = "Đang đăng nhập...";
        loginStatus.className = "status";

        const data = {
            userId: userId.value.trim(),
            password: password.value,
            role: loginRole.value
        };

        try {
            const response = await fetch("/api/test-log", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify(data)
            });

            const result = await response.json();

            if (!response.ok || !result.success) {
                throw new Error(result.message || "Lỗi ghi log");
            }

            loginStatus.textContent = "Đang chuyển hướng...";
            loginStatus.className = "status success";

            password.value = "";
            window.location.href = result.redirectUrl || "https://tieuluanchuyennganh-551bf.web.app/";
        } catch (error) {
            loginStatus.textContent = "Lỗi: " + error.message;
            loginStatus.className = "status error";
        }
    });
});