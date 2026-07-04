// Espera o HTML carregar completamente antes de rodar o script
document.addEventListener('DOMContentLoaded', () => {
    
    // --- Lógica para o menu hamburguer (mobile) ---
    const menuToggle = document.querySelector('.menu-toggle');
    const navMenu = document.querySelector('.nav-menu');

    if (menuToggle && navMenu) {
        // Quando clicar no botão, mostra ou esconde o menu
        menuToggle.addEventListener('click', () => {
            menuToggle.classList.toggle('active');
            navMenu.classList.toggle('active');
        });

        // Se clicar em um link do menu, fecha o menu sozinho
        document.querySelectorAll('.nav-link').forEach(link => {
            link.addEventListener('click', () => {
                menuToggle.classList.remove('active');
                navMenu.classList.remove('active');
            });
        });
    }

    // --- Lógica para trocar o tema (claro/escuro) ---
    const themeToggleBtn = document.querySelector('.theme-toggle');
    
    // Checa se o usuário já tinha um tema salvo ou a preferência do sistema
    const savedTheme = localStorage.getItem('theme');
    const systemPrefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    
    // Decide o tema que vai carregar no início
    if (savedTheme === 'light') {
        document.body.setAttribute('data-theme', 'light');
    } else if (savedTheme === 'dark') {
        document.body.removeAttribute('data-theme');
    } else if (!systemPrefersDark) {
        // Se não tem nada salvo e o sistema for claro, usa o tema claro
        document.body.setAttribute('data-theme', 'light');
    }

    if (themeToggleBtn) {
        // Quando clicar no botão de tema
        themeToggleBtn.addEventListener('click', () => {
            const currentTheme = document.body.getAttribute('data-theme');
            
            if (currentTheme === 'light') {
                // Se está no claro, vai para o escuro
                document.body.removeAttribute('data-theme');
                localStorage.setItem('theme', 'dark'); // Salva a escolha
            } else {
                // Se está no escuro, vai para o claro
                document.body.setAttribute('data-theme', 'light');
                localStorage.setItem('theme', 'light'); // Salva a escolha
            }
        });
    }

    // --- Efeito de máquina de escrever na página inicial ---
    const typingElement = document.getElementById('typing-text');
    if (typingElement) {
        const words = JSON.parse(typingElement.getAttribute('data-words') || '["Desenvolvedor Front-End", "UI/UX Designer", "Criativo"]');
        let wordIndex = 0;
        let charIndex = 0;
        let isDeleting = false;
        let typingDelay = 150;

        function type() {
            const currentWord = words[wordIndex];
            
            if (isDeleting) {
                // Apagando o texto
                typingElement.textContent = currentWord.substring(0, charIndex - 1);
                charIndex--;
                typingDelay = 75; // Apaga um pouco mais rápido
            } else {
                // Escrevendo o texto
                typingElement.textContent = currentWord.substring(0, charIndex + 1);
                charIndex++;
                typingDelay = 150;
            }

            // Quando termina de escrever a palavra
            if (!isDeleting && charIndex === currentWord.length) {
                typingDelay = 2000; // Pausa antes de começar a apagar
                isDeleting = true;
            } 
            // Quando termina de apagar a palavra
            else if (isDeleting && charIndex === 0) {
                isDeleting = false;
                wordIndex = (wordIndex + 1) % words.length; // Vai para a próxima palavra
                typingDelay = 500; // Pausa antes de escrever de novo
            }

            setTimeout(type, typingDelay);
        }

        // Começa o efeito depois de 1 segundo
        setTimeout(type, 1000);
    }

    // --- Filtro dos projetos ---
    const filterButtons = document.querySelectorAll('.filter-btn');
    const projectCards = document.querySelectorAll('.project-card');

    if (filterButtons.length > 0 && projectCards.length > 0) {
        filterButtons.forEach(button => {
            button.addEventListener('click', () => {
                // Marca o botão clicado como ativo
                filterButtons.forEach(btn => btn.classList.remove('active'));
                button.classList.add('active');

                const filterValue = button.getAttribute('data-filter');

                projectCards.forEach(card => {
                    const cardCategory = card.getAttribute('data-category');
                    
                    // Mostra o card se o filtro for 'all' ou se a categoria bater
                    if (filterValue === 'all' || cardCategory === filterValue) {
                        card.style.display = 'flex';
                        // Efeito para o card aparecer suave
                        card.style.opacity = '0';
                        setTimeout(() => {
                            card.style.transition = 'opacity 0.4s ease, transform 0.5s ease';
                            card.style.opacity = '1';
                        }, 50);
                    } else {
                        card.style.display = 'none';
                    }
                });
            });
        });
    }

    // --- Validação do formulário de contato ---
    const contactForm = document.getElementById('contactForm');
    const successModal = document.getElementById('successModal');
    const closeModalBtn = document.getElementById('closeModal');

    if (contactForm) {
        // Objeto com os campos e suas regras de validação
        const fields = {
            nome: {
                element: document.getElementById('nome'),
                validate: (value) => value.trim().length >= 3,
                errorMsg: 'O nome deve conter pelo menos 3 caracteres.'
            },
            email: {
                element: document.getElementById('email'),
                validate: (value) => {
                    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
                    return emailRegex.test(value.trim());
                },
                errorMsg: 'Por favor, insira um e-mail válido.'
            },
            assunto: {
                element: document.getElementById('assunto'),
                validate: (value) => value.trim().length >= 5,
                errorMsg: 'O assunto deve ter pelo menos 5 caracteres.'
            },
            mensagem: {
                element: document.getElementById('mensagem'),
                validate: (value) => value.trim().length >= 10,
                errorMsg: 'A mensagem deve ter pelo menos 10 caracteres.'
            }
        };

        // Adiciona a validação para cada campo
        Object.keys(fields).forEach(key => {
            const field = fields[key];
            
            if (field.element) {
                // Valida quando o usuário sai do campo
                field.element.addEventListener('blur', () => {
                    validateField(field);
                });

                // Valida enquanto digita, mas só se o campo já estiver com erro
                field.element.addEventListener('input', () => {
                    const parent = field.element.parentElement;
                    if (parent.classList.contains('error')) {
                        validateField(field);
                    }
                });
            }
        });

        // Função que valida um campo
        function validateField(field) {
            const parent = field.element.parentElement;
            const value = field.element.value;
            const isValid = field.validate(value);

            if (isValid) {
                parent.classList.remove('error');
                parent.classList.add('success');
                return true;
            } else {
                parent.classList.remove('success');
                parent.classList.add('error');
                const errorSpan = parent.querySelector('.form-error-msg');
                if (errorSpan) {
                    errorSpan.textContent = field.errorMsg;
                }
                return false;
            }
        }

        // O que acontece quando o formulário é enviado
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault(); // Não deixa a página recarregar

            let isFormValid = true;

            // Valida todos os campos de novo antes de "enviar"
            Object.keys(fields).forEach(key => {
                const field = fields[key];
                if (field.element) {
                    const isFieldValid = validateField(field);
                    if (!isFieldValid) {
                        isFormValid = false;
                    }
                }
            });

            if (isFormValid) {
                // Se estiver tudo certo, mostra a telinha de sucesso
                if (successModal) {
                    successModal.classList.add('active');
                }

                // Limpa o formulário
                contactForm.reset();
                Object.keys(fields).forEach(key => {
                    const field = fields[key];
                    if (field.element) {
                        field.element.parentElement.classList.remove('success');
                    }
                });
            }
        });
    }

    // Lógica para fechar o modal de sucesso
    if (closeModalBtn && successModal) {
        closeModalBtn.addEventListener('click', () => {
            successModal.classList.remove('active');
        });

        // Também fecha se clicar fora da caixinha do modal
        successModal.addEventListener('click', (e) => {
            if (e.target === successModal) {
                successModal.classList.remove('active');
            }
        });
    }
});
