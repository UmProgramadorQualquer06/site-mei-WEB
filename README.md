*DESCRIÇÃO:*
- O site trata-se de um catalogo online de produtos, onde os clientes podem escolher um produto e entrar em contanto direto com o MEI para a negociação.
- A empresa (CS Importss) é uma empresa que compra produtos online, e os revende.

  *TECNOLOGIAS USADAS:*
  - O site em si é programado em HTML, CSS e Java Script. Foi cogitado a ideia de usar PHP, porém, essa ideia foi descatarda posteriomente, por motivos de praticidade.
  - Para o serviço de hospedagem, utilizamos o Vercel (com o plano gratuito). Escolhemos ele devido a sua relativa simplicidade e pouca burocracia, tanto em quesitos técnicos (como configurações e afins) quanto sobre seu plano gratuito.
  - O sistema é frontend puro.
 
  *COMO CONFIGURAR E RODA LOCALMENTE:*
  
  - EXECUTANDO O SITE PRINCIPAL:
    - Para executar o projeto localmente, é necessario utilizar o Visual Studio Code com a extensão Live Server instalada. O Live Server permite executar páginas HTML localmente e visualizar o resultado diretamente no navegador.
    - Com a extensão instalada, será necessário criar uma pasta para armazenar os arquivos do site. Crie uma pasta no seu computador com o nome site-mei (ou outro nome de sua preferência), escolha qualquer local para armazená-la. Baixe os arquivos correspondentes ao site principal deste repositório e coloque-os dentro da pasta criada.
    - Abra o Visual Studio Code, clique em Arquivo > Abrir Pasta e selecione a pasta site-mei, Com a pasta aberta, localize o arquivo index.html, clique com o botão direito do mouse sobre ele e selecione "Open with Live Server". O navegador será aberto automaticamente, exibindo o site em execução localmente no seu computador.
      
  - EXECUTANDO O SISTEMA ADMIN_CSImportss:
    - A pasta ADMIN_CSImportss contém um sistema independente do site principal. Sua finalidade é facilitar o cadastro de novos produtos: o sistema reúne as informações fornecidas pelo usuário e gera um trecho de código HTML com base nesses dados.
    - Importante: o código HTML gerado não é inserido automaticamente no site. Após a geração, o usuário precisa copiar o código e adicioná-lo manualmente aos arquivos do site principal.
    - Para executar o sistema, você pode criar uma segunda pasta no seu computador, com o nome ADMIN (ou outro nome de sua preferência). Essa pasta deve ficar separada da pasta site-mei. Baixe os arquivos da pasta ADMIN_CSImportss deste repositório e coloque-os dentro da pasta ADMIN, mantendo a estrutura original dos arquivos. Alternativamente, você pode utilizar a pasta onde o sistema ADMIN já está localizado. 
    - Abra uma nova janela do Visual Studio Code em Arquivo > Nova Janela. Na nova janela, acesse Arquivo > Abrir Pasta e selecione a pasta ADMIN (ou ADMIN_CSImportss). Localize o arquivo admin.html, clique nele com o botão direito do mouse e selecione Open with Live Server. O navegador será aberto. A partir daí, basta seguir as instruções apresentadas pela própria página do sistema.
    - É necessário acessar um segundo repositório para baixar o sistema ADMIN. 
    - Link do repositorio do sistema ADMIN_CSImportss: https://github.com/UmProgramadorQualquer06/site-mei-WEB-sistema-ADMIN.git

*Observações importantes*
- O site principal e o sistema ADMIN_CSImportss devem ser executados a partir de pastas independentes. Não coloque os arquivos do ADMIN_CSImportss dentro da pasta site-mei, pois isso pode provocar conflitos e erros durante a execução.
- O projeto não utiliza nenhum sistema de banco de dados.
- O projeto não possui sistema de autenticação ou proteção por senha.
- Este repositório está integrado à plataforma Vercel. Isso significa que, quando alterações são enviadas (por meio de push) para a branch do GitHub conectada à Vercel, uma nova implantação do site é iniciada automaticamente. Dessa forma, o site hospedado é atualizado sem a necessidade de realizar o processo de publicação manualmente a cada alteração.
- Os arquivos do sistema ADMIN_CSImportss não foram colocados neste repositório, pois geraria conflito entre os dois sistemas. O repositório do código do site é conectado ao Vercel, se ambos sistemas estiverem no mesmo repositório, o site não funcionaria, por isso, ele foi enviado de forma separada deste repositório, e se encontra em outro repositório.  
 
*Links:* 
- Link do repositorio do sistema ADMIN_CSImportss: https://github.com/UmProgramadorQualquer06/site-mei-WEB-sistema-ADMIN.git
- Link do site: https://site-mei-web.vercel.app
- Link da divulgação do projeto no Linkedin: https://lnkd.in/p/gB44upHV
