'use strict';
window.QZ = window.QZ || {};
QZ.cases = ['A Primeira Ocorrência','Documentos Falsificados','Dupla Identidade','Conexões Suspeitas','A Rede','Arquivo Confidencial','A Testemunha','Identidade Alterada','Operação de Limpeza','O Falsificador','Vigilância','Perfil do Suspeito','Rastros Digitais','Ordem de Prioridade','O Fantasma','Cidade em Números','Padrão Oculto','O Homem que Nunca Existiu','O Sistema Fragmentado','QUERY ZERO'];
QZ.db = {
 distritos:[{id:1,nome:'Centro',populacao:32000},{id:2,nome:'Porto',populacao:18400},{id:3,nome:'Norte',populacao:26500},{id:4,nome:'Estação',populacao:9700}],
 cidadaos:[{id:101,nome:'Mara Vale',idade:34,profissao:'Arquivista',distrito_id:1},{id:102,nome:'Elias Voss',idade:42,profissao:'Engenheiro',distrito_id:2},{id:103,nome:'Lia Mercer',idade:28,profissao:'Médica',distrito_id:3},{id:104,nome:'Noah Reed',idade:37,profissao:'Motorista',distrito_id:4}],
 veiculos:[{id:1,placa:'BW-719',modelo:'Sedã',proprietario_id:102},{id:2,placa:'BW-402',modelo:'Van',proprietario_id:104}],
 ocorrencias:[{id:701,categoria:'Arquivo violado',data:'2026-12-16 00:00',distrito_id:1,gravidade:5},{id:702,categoria:'Sinal perdido',data:'2026-12-16 00:04',distrito_id:2,gravidade:3},{id:703,categoria:'Acesso indevido',data:'2026-12-16 00:09',distrito_id:4,gravidade:4}],
 evidencias:[{id:1,ocorrencia_id:701,descricao:'Ordem de transferência assinada antes da abertura do caso.',tipo:'Documento'}],
 agentes:[{id:1,nome:'Helena Ward',cargo:'Supervisora',cidadao_id:null}],
 envolvidos:[{ocorrencia_id:701,cidadao_id:101,papel:'Testemunha'},{ocorrencia_id:702,cidadao_id:102,papel:'Comunicante'}]
};
QZ.concepts=['Tabelas, registros e colunas','Tipos de dados','Chaves e relacionamentos','Manipulação de dados','Consultas e filtros','Agregações e JOIN','Normalização e transações'];
QZ.intro=[{tag:'TRANSMISSÃO 01 / 03',title:'A cidade perdeu a memória.',body:'00h00. Três alertas surgem no sistema de Blackwood. Em poucos segundos, registros começam a desaparecer. O centro de operações perde o contato com seus próprios arquivos.'},{tag:'TRANSMISSÃO 02 / 03',title:'Uma voz no escuro.',body:'V.E.R.A.: Investigador, se consegue me ouvir, não confie em tudo o que lê. Os registros da cidade são nossas únicas testemunhas. E alguém está reescrevendo o depoimento delas.'},{tag:'TRANSMISSÃO 03 / 03',title:'Seu primeiro caso.',body:'Um fragmento do arquivo de ocorrências sobreviveu. Reconstrua os documentos, recupere a tabela e descubra o que aconteceu no distrito central. Eu acompanho você. Por enquanto.'}];
