document.addEventListener("DOMContentLoaded", function () {
    function csrfToken() {
        const field = document.querySelector("[name=csrfmiddlewaretoken]");
        if (field) return field.value;

        for (const item of document.cookie.split(";")) {
            const cookie = item.trim();
            if (cookie.startsWith("csrftoken=")) return cookie.slice(10);
        }

        return "";
    }

    async function lerResposta(response) {
        const tipo = response.headers.get("content-type") || "";

        if (response.redirected || !tipo.includes("application/json")) {
            if (response.status === 401 || response.redirected) {
                throw { mensagem: "Sua sessão expirou. Entre novamente no sistema." };
            }
            throw { mensagem: "O servidor retornou uma resposta inesperada. Tente novamente." };
        }

        const dados = await response.json();
        if (!response.ok) throw dados;
        return dados;
    }

    function errorText(data) {
        if (data && data.erros) {
            let mensagem = "";
            for (const campo in data.erros) {
                data.erros[campo].forEach(erro => {
                    mensagem += campo + ": " + erro.message + "\n";
                });
            }
            return mensagem || data.mensagem || "Verifique os dados informados.";
        }
        return data && data.mensagem ? data.mensagem : "Não foi possível concluir a operação.";
    }

    document.querySelectorAll("form[data-ajax-url]").forEach(function (form) {
        form.addEventListener("submit", async function (event) {
            event.preventDefault();
            if (form.dataset.enviando === "true") return;

            const button = form.querySelector("button[type=submit], input[type=submit]");
            const original = button ? (button.textContent || button.value) : "";
            form.dataset.enviando = "true";
            if (button) {
                button.disabled = true;
                if (button.tagName === "INPUT") button.value = "Salvando...";
                else button.textContent = "Salvando...";
            }

            try {
                const response = await fetch(form.dataset.ajaxUrl, {
                    method: "POST",
                    body: new FormData(form),
                    headers: {
                        "X-Requested-With": "XMLHttpRequest",
                        "X-CSRFToken": csrfToken()
                    }
                });
                const data = await lerResposta(response);
                alert(data.mensagem || "Registro salvo com sucesso!");
                window.location.href = form.dataset.redirectUrl || window.location.href;
            } catch (error) {
                alert(errorText(error));
                form.dataset.enviando = "false";
                if (button) {
                    button.disabled = false;
                    if (button.tagName === "INPUT") button.value = original;
                    else button.textContent = original;
                }
            }
        });
    });

    document.addEventListener("click", async function (event) {
        const button = event.target.closest(".ajax-delete, .btn-excluir-cisterna");
        if (!button || button.disabled) return;
        event.preventDefault();

        if (!confirm(button.dataset.confirm || "Tem certeza que deseja excluir este registro?")) return;

        const original = button.textContent;
        button.disabled = true;
        button.textContent = "Excluindo...";

        try {
            const response = await fetch(button.dataset.url, {
                method: "POST",
                headers: {
                    "X-Requested-With": "XMLHttpRequest",
                    "X-CSRFToken": csrfToken()
                }
            });
            const data = await lerResposta(response);
            alert(data.mensagem || "Registro excluído com sucesso!");
            const row = button.closest(".crud-row, tr, .cisterna-row");
            if (row) row.remove();
        } catch (error) {
            alert(errorText(error));
            button.disabled = false;
            button.textContent = original;
        }
    });

    document.addEventListener("click", async function (event) {
        const button = event.target.closest(".ajax-resolver-alerta");
        if (!button || button.disabled) return;
        event.preventDefault();

        const original = button.textContent;
        button.disabled = true;
        button.textContent = "Atualizando...";

        try {
            const response = await fetch(button.dataset.url, {
                method: "POST",
                headers: {
                    "X-Requested-With": "XMLHttpRequest",
                    "X-CSRFToken": csrfToken()
                }
            });
            const data = await lerResposta(response);
            const card = button.closest(".alerta-card");

            if (card) {
                card.classList.add("resolvido");
                const status = card.querySelector(".status-pendente");
                if (status) {
                    status.className = "alerta-status status-resolvido";
                    status.textContent = "Resolvido";
                }
                const icon = card.querySelector(".alerta-icone");
                if (icon) {
                    icon.className = "alerta-icone resolvido-icone";
                    icon.textContent = "✓";
                }
                button.closest("form")?.remove();
            }

            alert(data.mensagem || "Alerta resolvido!");
        } catch (error) {
            alert(errorText(error));
            button.disabled = false;
            button.textContent = original;
        }
    });
});
