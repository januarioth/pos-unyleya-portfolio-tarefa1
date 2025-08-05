// Vue.js Application - Cartão de Visitas
const { createApp, ref, onMounted } = Vue;

createApp({
    setup() {
        // Estado reativo da aplicação
        const activeTab = ref('sobre');
        const isDarkTheme = ref(false);

        // Configuração das abas de navegação
        const tabs = ref([
            { id: 'sobre', name: 'Sobre' },
            { id: 'habilidades', name: 'Habilidades' },
            { id: 'projetos', name: 'Projetos' },
            { id: 'contato', name: 'Contato' }
        ]);

        // Informações pessoais
        const personalInfo = ref({
            name:  'Thalita Brito',
            title: 'Desenvolvedora ABAP',
            about: 'Sou uma desenvolvedora apaixonada por tecnologia com 4 anos de experiência, desde infraestrutura até em SAP, sempre buscando as melhores práticas e tecnologias mais atuais.',
            goals: 'Busco constantemente me atualizar com as novas tecnologias e contribuir para projetos que façam a diferença. Meu objetivo é crescer como tech lead e mentora, ajudando outros desenvolvedores em sua jornada.'
        });

        // Habilidades técnicas com níveis
        const skills = ref([
            { name: 'JavaScript', level: 70 },
            { name: 'ABAP', level: 85 },
            { name: 'SAP Process', level: 80 },    
        ]);

        // Soft skills
        const softSkills = ref([
            'Comunicação Efetiva',
            'Trabalho em Equipe',
            'Resolução de Problemas',
            'Liderança',
            'Adaptabilidade',
            'Pensamento Crítico'
        ]);

        // Portfolio de projetos
        const projects = ref([
            {
                name: 'Aplicativo para solicitação de periféricos.',
                description: 'Plataforma para que usuários fizessem a solicitação de periféricos e retirassem posteriormente com autonomia.',
                technologies: ['PowerApps']
            },
            {
                name: 'Front-end para alocação de script',
                description: 'Dashboard responsivo para análise de dados com gráficos interativos e relatórios em tempo real, sobre vulnerabilidades de computadores das máquinas de fábrica',
                technologies: ['React', 'js']
            },
        ]);

        // Informações de contato
        const contactInfo = ref([
            { type: 'Email', value: 'thalitabrito2002@gmail.com', icon: '📧' },
            { type: 'Telefone', value: '+55 (11) 99999-9999', icon: '📱' },
            { type: 'Localização', value: 'São Paulo, SP', icon: '📍' },
            { type: 'Site', value: 'www.thalitabrito.dev', icon: '🌐' }
        ]);

        // Redes sociais
        const socialMedia = ref([
            { platform: 'LinkedIn', handle: '/in/thalitabrito-dev', icon: '💼' },
            { platform: 'GitHub', handle: '@thalitabrito-dev', icon: '💻' },
            { platform: 'Twitter', handle: '@thalitabrito_dev', icon: '🐦' },
            { platform: 'Instagram', handle: '@thalitabrito.codes', icon: '📸' }
        ]);

        // Elementos flutuantes para animação de fundo
        const floatingElements = ref([]);

        // Função para alternar tema
        const toggleTheme = () => {
            isDarkTheme.value = !isDarkTheme.value;
            
            // Salvar preferência no localStorage se disponível
            if (typeof Storage !== 'undefined') {
                localStorage.setItem('darkTheme', isDarkTheme.value);
            }
        };

        // Função para criar elementos flutuantes
        const createFloatingElements = () => {
            const numElements = window.innerWidth < 768 ? 10 : 20; // Menos elementos em mobile
            
            for (let i = 0; i < numElements; i++) {
                floatingElements.value.push({
                    style: {
                        left: Math.random() * 100 + '%',
                        top: Math.random() * 100 + '%',
                        width: Math.random() * 60 + 20 + 'px',
                        height: Math.random() * 60 + 20 + 'px',
                        animationDelay: Math.random() * 6 + 's',
                        animationDuration: (Math.random() * 4 + 4) + 's'
                    }
                });
            }
        };

        // Função para carregar preferências salvas
        const loadPreferences = () => {
            if (typeof Storage !== 'undefined') {
                const savedTheme = localStorage.getItem('darkTheme');
                if (savedTheme !== null) {
                    isDarkTheme.value = savedTheme === 'true';
                }
            }
        };

        // Função para personalizar dados (para facilitar personalização)
        const updatePersonalInfo = (newInfo) => {
            Object.assign(personalInfo.value, newInfo);
        };

        const addSkill = (skill) => {
            skills.value.push(skill);
        };

        const addProject = (project) => {
            projects.value.push(project);
        };

        // Hook executado quando o componente é montado
        onMounted(() => {
            createFloatingElements();
            loadPreferences();
            
            // Adicionar listener para redimensionamento da tela
            window.addEventListener('resize', () => {
                // Recriar elementos flutuantes se necessário
                if (floatingElements.value.length !== (window.innerWidth < 768 ? 10 : 20)) {
                    floatingElements.value = [];
                    createFloatingElements();
                }
            });
        });

        // Retornar todas as propriedades e métodos para o template
        return {
            // Estados reativos
            activeTab,
            isDarkTheme,
            tabs,
            personalInfo,
            skills,
            softSkills,
            projects,
            contactInfo,
            socialMedia,
            floatingElements,
            
            // Métodos
            toggleTheme,
            updatePersonalInfo,
            addSkill,
            addProject
        };
    }
}).mount('#app');