
# Manual Técnico — SMC

## 1. Apresentação

O Sistema de Monitoramento do Nível de Água em Cisternas (SMC) é uma aplicação web desenvolvida para acompanhar o nível de água armazenado em cisternas. O sistema permite cadastrar cisternas, participantes, municípios, localidades e dispositivos, além de registrar leituras e acompanhar situações que precisam de atenção.

## 2. Tecnologias utilizadas

As principais tecnologias utilizadas no desenvolvimento são:

- **Python:** linguagem de programação utilizada no projeto.
- **Django 6.1:** framework utilizado para desenvolver a aplicação web.
- **SQLite:** banco de dados utilizado para armazenar as informações.
- **HTML, CSS e JavaScript:** tecnologias utilizadas na construção das páginas e na interface do sistema.
- **Pillow:** biblioteca utilizada para trabalhar com imagens.

As dependências do projeto estão registradas no arquivo `requirements.txt`.

## 3. Estrutura do projeto

O repositório está organizado da seguinte forma:

- `config/`: contém as configurações principais do projeto Django.
- `monitoramento/`: aplicação responsável pelas funcionalidades de monitoramento.
- `docs/`: reúne a documentação do projeto.
- `media/`: armazena arquivos enviados para o sistema, como imagens de cisternas.
- `manage.py`: arquivo utilizado para executar comandos administrativos do Django.
- `requirements.txt`: lista as dependências necessárias para executar o projeto.
- `README.md`: apresenta informações gerais sobre o sistema.

## 4. Modelos e funcionamento

O sistema utiliza modelos Django para organizar e armazenar os dados.

Os principais modelos são:

- **Participante:** armazena o nome dos participantes relacionados às cisternas.
- **Município:** registra o nome do município e a sigla do estado.
- **Localidade:** armazena informações sobre as localidades.
- **Cisterna:** reúne informações de identificação, localização, capacidade e situação da cisterna.
- **Dispositivo:** registra os sensores e dispositivos associados às cisternas.
- **LeituraTelemetria:** armazena os níveis de água e outras informações coletadas pelos sensores.
- **Alerta:** registra situações em que o nível de água exige atenção.
- **PerfilUsuario:** relaciona usuários do sistema aos municípios.

### 4.1 Classificação do nível de água

As leituras de nível são registradas em porcentagem, de 0% a 100%. O sistema utiliza as seguintes faixas:

| Nível registrado | Situação |
|---|---|
| 70% ou mais | Normal |
| De 30% até menos de 70% | Atenção |
| Abaixo de 30% | Crítico |

Quando uma nova leitura faz a cisterna entrar em uma situação de atenção ou crítica, o sistema pode gerar um alerta automaticamente. Ao entrar em situação crítica, também é acionada a função de envio de e-mail.

## 5. Requisitos para instalação

Para executar o projeto, é necessário ter:

- Python instalado;
- Git instalado;
- Acesso ao repositório do projeto;
- Um terminal para executar os comandos.

## 6. Instalação e execução

### 6.1 Obter o projeto

No terminal, execute:

```bash
git clone https://github.com/limaleticia2-ux/SMC.git
```

Entre na pasta do projeto:

```bash
cd SMC
```

### 6.2 Criar um ambiente virtual

No Windows:

```powershell
python -m venv venv
```

Ative o ambiente:

```powershell
venv\Scripts\Activate.ps1
```

No Linux ou macOS:

```bash
python3 -m venv venv
source venv/bin/activate
```

### 6.3 Instalar as dependências

Com o ambiente virtual ativado, execute:

```bash
pip install -r requirements.txt
```

### 6.4 Preparar o banco de dados

Execute as migrações:

```bash
python manage.py migrate
```

### 6.5 Criar um usuário administrador

Para acessar a área administrativa, execute:

```bash
python manage.py createsuperuser
```

Preencha as informações solicitadas pelo terminal.

### 6.6 Iniciar o servidor

Execute:

```bash
python manage.py runserver
```

Depois, acesse pelo navegador:

http://127.0.0.1:8000/

Para encerrar o servidor, pressione `Ctrl + C` no terminal.

## 7. Configurações

As configurações principais estão no arquivo `config/settings.py`.

Entre elas estão:

- Configuração do banco de dados SQLite;
- Idioma da aplicação, definido como português do Brasil;
- Fuso horário, definido como `America/Fortaleza`;
- Configurações de arquivos estáticos e de mídia;
- Configurações de autenticação e acesso;
- Configuração do envio de e-mails.

O projeto também utiliza variáveis de ambiente para configurações como chave secreta, modo de depuração, hosts permitidos e token de comunicação dos dispositivos.

Em uma implantação real, as chaves e os tokens devem ser configurados de forma segura, sem serem publicados no repositório.

## 8. Controle de acesso

O sistema utiliza o mecanismo de autenticação do Django para controlar o acesso dos usuários.

As funcionalidades disponíveis podem variar de acordo com o perfil e as permissões atribuídas. O projeto também utiliza grupos de usuários para organizar permissões de acesso.


## 9. Monitoramento e comunicação

O sistema recebe as leituras dos dispositivos por meio de uma API, responsável por registrar os dados enviados pelos sensores.

### 9.1 Endpoint para recebimento de leituras

- **Rota:** `/api/leituras/`
- **Método HTTP:** POST
- **Autenticação:** token enviado no cabeçalho `X-Device-Token`.

A requisição deve conter os seguintes campos obrigatórios:

- `identificacao`: identificação do dispositivo cadastrado.
- `nivel`: nível de água da cisterna, em porcentagem, entre 0 e 100.

Também podem ser enviados os seguintes campos opcionais:

- `temperatura_agua`;
- `temperatura_ar`;
- `umidade_ar`;
- `qualidade_agua_ppm`;
- `tensao_bateria`;
- `tensao_placa_solar`.

Os dados são validados antes do registro. O dispositivo precisa estar cadastrado e ativo para que a leitura seja aceita.

### 9.2 Respostas da API

| Código HTTP | Significado |
|---|---|
| 201 | Leitura recebida e registrada com sucesso. |
| 400 | Dados ausentes ou inválidos. |
| 403 | Token de autenticação inválido ou não informado. |
| 404 | Dispositivo não encontrado ou inativo. |
| 405 | Método HTTP não permitido. |

Após o registro, o sistema atualiza a situação da cisterna e verifica a necessidade de gerar alertas.


## 10. Testes e manutenção

Após a instalação, recomenda-se verificar se o sistema inicia corretamente, se as páginas podem ser acessadas e se as funcionalidades principais estão funcionando.

Também é importante conferir o cadastro de informações, o registro de leituras e a geração de alertas.

Para manter o projeto atualizado, obtenha as alterações mais recentes do repositório e execute novamente as migrações, quando necessário:

```bash
git pull
python manage.py migrate
```

## 11. Repositório

O código-fonte e a documentação do projeto estão disponíveis em:

https://github.com/limaleticia2-ux/SMC

---

**SMC — Sistema de Monitoramento do Nível de Água em Cisternas**  
IFRN — Campus São Paulo do Potengi
