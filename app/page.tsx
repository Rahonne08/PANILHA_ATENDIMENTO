'use client';

import { useState, useEffect } from 'react';

type FormData = {
  nomeSolicitante: string;
  cpfCnpj: string;
  rg: string;
  orgaoEmissor: string;
  uf: string;
  nis: string;
  dataNascimento: string;
  nomeMae: string;
  telefone: string;
  email: string;
  novaUc: string;
  parceiroNegocioNovo: string;
  instalacao: string;
  leituraDia: string;
  ucAnterior: string;
  parceiroNegocioAnterior: string;
  endereco: string;
  cidade: string;
  bairro: string;
  cep: string;
  protocolo: string;
  servicRequest: string;
  prazoServico: string;
  coordenadasGeografica: string;
  pontoReferencia: string;
};

const initialData: FormData = {
  nomeSolicitante: '',
  cpfCnpj: '',
  rg: '',
  orgaoEmissor: '',
  uf: '',
  nis: '',
  dataNascimento: '',
  nomeMae: '',
  telefone: '',
  email: '',
  novaUc: '',
  parceiroNegocioNovo: '',
  instalacao: '',
  leituraDia: '',
  ucAnterior: '',
  parceiroNegocioAnterior: '',
  endereco: '',
  cidade: '',
  bairro: '',
  cep: '',
  protocolo: '',
  servicRequest: '',
  prazoServico: '',
  coordenadasGeografica: '',
  pontoReferencia: '',
};

const docsCol1 = [
  "NOVO ORÇAMENTO DE CONEXÃO",
  "CONTRATO ADESÃO",
  "T. TITULARIDADE SAP",
  "PROTOCOLO",
  "PLANILHA DE DANOS ELÉTRICOS",
  "DEVOLUÇÃO DE CRÉDITO",
  "CNR: RECLAMA"
];
const docsCol2 = [
  "CONEXÃO PROVISÓRIA",
  "FINANCIAMENTO DE PADRÃO",
  "T. TITULARIDADE AJURI",
  "TERMO ADITIVO PARCELAMENTO",
  "DANOS NÃO ELÉTRICOS",
  "DESISTÊNCIA DE SERVIÇOS",
  "AFERIÇÃO"
];

function FormRow({ children }: { children: React.ReactNode }) {
  return <div className="grid grid-cols-12 gap-2 md:gap-3 items-center mb-3">{children}</div>;
}

function Label({ children, colSpan = "col-span-4" }: { children: React.ReactNode, colSpan?: string }) {
  return <label className={`${colSpan} text-right text-[10px] uppercase font-bold text-slate-500 pr-1 md:pr-2 leading-tight`}>{children}</label>;
}

function Input({ value, onChange, colSpan = "col-span-8", name }: { value: string, onChange: any, colSpan?: string, name: string }) {
  return (
    <input 
      type="text" 
      name={name} 
      value={value} 
      onChange={onChange} 
      className={`${colSpan} bg-[#1A1D23] border border-slate-700 rounded px-3 py-1.5 md:py-2 text-sm text-white focus:outline-none focus:border-blue-500 w-full transition-colors`} 
    />
  );
}

export default function Home() {
  const [data, setData] = useState<FormData>(initialData);
  const [docType, setDocType] = useState('DOCUMENTO');
  
  useEffect(() => {
    const onAfterPrint = () => {
      // Optional: do something after print
    };
    window.addEventListener('afterprint', onAfterPrint);
    return () => window.removeEventListener('afterprint', onAfterPrint);
  }, []);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setData(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleClear = () => {
    setData(initialData);
  };

  const handlePrint = (type: string) => {
    setDocType(type);
    setTimeout(() => {
      window.print();
    }, 200);
  };

  return (
    <div className="min-h-screen bg-[#0F1115] text-slate-300 font-sans flex flex-col overflow-hidden">
      
      {/* Header Navigation */}
      <header className="print:hidden h-16 border-b border-slate-800 bg-[#16191E] flex items-center justify-between px-4 md:px-8 flex-shrink-0">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 bg-blue-600 rounded flex items-center justify-center">
            <span className="text-white font-bold">EQ</span>
          </div>
          <h1 className="text-white font-medium tracking-tight text-lg">DocuFlow <span className="text-slate-500 font-normal">| Gestão de Termos</span></h1>
        </div>
        <div className="flex items-center gap-6 hidden md:flex">
          <div className="text-xs uppercase tracking-widest text-slate-500 font-semibold">Status do Sistema: <span className="text-emerald-500">Operacional</span></div>
          <div className="w-8 h-8 rounded-full bg-slate-700"></div>
        </div>
      </header>

      {/* --- SCREEN VIEW --- */}
      <main className="print:hidden flex-grow flex overflow-hidden flex-col lg:flex-row">
        
        {/* Left Column: Form */}
        <div className="flex-grow overflow-y-auto border-r border-slate-800 bg-[#111419] p-4 md:p-8">
          <h1 className="text-white text-sm font-semibold uppercase tracking-wider mb-6 pb-3 border-b border-slate-800">
            Inserir dados abaixo para preenchimento automático
          </h1>
          
          <div className="flex flex-col gap-1 mb-4">
            <FormRow>
              <Label>Nome do Solicitante:</Label>
              <Input name="nomeSolicitante" value={data.nomeSolicitante} onChange={handleChange} />
            </FormRow>
            <FormRow>
              <Label>CPF/CNPJ:</Label>
              <Input name="cpfCnpj" value={data.cpfCnpj} onChange={handleChange} />
            </FormRow>
            <FormRow>
              <Label colSpan="col-span-4">RG:</Label>
              <Input colSpan="col-span-2 md:col-span-3" name="rg" value={data.rg} onChange={handleChange} />
              <Label colSpan="col-span-3 md:col-span-2">Orgão Emissor:</Label>
              <Input colSpan="col-span-2 md:col-span-1" name="orgaoEmissor" value={data.orgaoEmissor} onChange={handleChange} />
              <Label colSpan="col-span-1">UF:</Label>
              <Input colSpan="col-span-2 md:col-span-1" name="uf" value={data.uf} onChange={handleChange} />
            </FormRow>
            <FormRow>
              <Label>NIS:</Label>
              <Input name="nis" value={data.nis} onChange={handleChange} />
            </FormRow>
            <FormRow>
              <Label>Data de Nascimento:</Label>
              <Input name="dataNascimento" value={data.dataNascimento} onChange={handleChange} />
            </FormRow>
            <FormRow>
              <Label>Nome da Mãe:</Label>
              <Input name="nomeMae" value={data.nomeMae} onChange={handleChange} />
            </FormRow>
            <FormRow>
              <Label>Telefone:</Label>
              <Input name="telefone" value={data.telefone} onChange={handleChange} />
            </FormRow>
            <FormRow>
              <Label>E-Mail:</Label>
              <Input name="email" value={data.email} onChange={handleChange} />
            </FormRow>
          </div>
          
          <h2 className="text-white text-sm font-semibold uppercase tracking-wider mt-8 mb-6 pb-3 border-b border-slate-800">
            Dados da Instalação:
          </h2>
          
          <div className="flex flex-col gap-1">
            <FormRow>
              <Label>NOVA UC:</Label>
              <Input name="novaUc" value={data.novaUc} onChange={handleChange} />
            </FormRow>
            <FormRow>
              <Label>Parceiro de Negocio Novo:</Label>
              <Input name="parceiroNegocioNovo" value={data.parceiroNegocioNovo} onChange={handleChange} />
            </FormRow>
            <FormRow>
              <Label>Instalação:</Label>
              <Input colSpan="col-span-3 md:col-span-4" name="instalacao" value={data.instalacao} onChange={handleChange} />
              <Label colSpan="col-span-3 md:col-span-2">Leitura do dia:</Label>
              <Input colSpan="col-span-2 md:col-span-2" name="leituraDia" value={data.leituraDia} onChange={handleChange} />
            </FormRow>
            <FormRow>
              <Label>UC ANTERIOR:</Label>
              <Input name="ucAnterior" value={data.ucAnterior} onChange={handleChange} />
            </FormRow>
            <FormRow>
              <Label>Parceiro de Negocio Anterior:</Label>
              <Input name="parceiroNegocioAnterior" value={data.parceiroNegocioAnterior} onChange={handleChange} />
            </FormRow>
            <FormRow>
              <Label>Endereço:</Label>
              <Input name="endereco" value={data.endereco} onChange={handleChange} />
            </FormRow>
            <FormRow>
              <Label>Cidade:</Label>
              <Input name="cidade" value={data.cidade} onChange={handleChange} />
            </FormRow>
            <FormRow>
              <Label>Bairro:</Label>
              <Input name="bairro" value={data.bairro} onChange={handleChange} />
            </FormRow>
            <FormRow>
              <Label>CEP:</Label>
              <Input name="cep" value={data.cep} onChange={handleChange} />
            </FormRow>
            <FormRow>
              <Label>Protocolo:</Label>
              <Input name="protocolo" value={data.protocolo} onChange={handleChange} />
            </FormRow>
            <FormRow>
              <Label>Servic Request:</Label>
              <Input name="servicRequest" value={data.servicRequest} onChange={handleChange} />
            </FormRow>
            <FormRow>
              <Label>Prazo do serviço:</Label>
              <Input name="prazoServico" value={data.prazoServico} onChange={handleChange} />
            </FormRow>
            <FormRow>
              <Label>Coordenadas Geografica:</Label>
              <Input colSpan="col-span-4 md:col-span-4" name="coordenadasGeografica" value={data.coordenadasGeografica} onChange={handleChange} />
            </FormRow>
            <FormRow>
              <Label>Ponto de Referencia:</Label>
              <Input name="pontoReferencia" value={data.pontoReferencia} onChange={handleChange} />
            </FormRow>
          </div>
        </div>

        {/* Right Column: Buttons */}
        <div className="w-full lg:w-[360px] flex-shrink-0 flex flex-col bg-[#16191E] overflow-y-auto">
          <div className="p-4 border-b border-slate-800 flex flex-col gap-3">
            <div className="flex gap-3 h-16">
              <div className="flex-1 bg-[#0A0C0E] flex flex-col items-center justify-center rounded border border-slate-800 shadow-inner">
                <div className="text-slate-500 font-bold text-[8px] uppercase tracking-widest leading-none self-start ml-2 md:ml-3">Grupo</div>
                <div className="text-slate-300 font-black text-xl md:text-2xl tracking-tighter leading-none my-1">equatorial</div>
                <div className="text-slate-500 font-bold text-[8px] uppercase tracking-widest leading-none self-end mr-2 md:mr-3">Energia</div>
              </div>
              <button 
                onClick={handleClear} 
                className="flex-1 border border-slate-700 hover:bg-slate-800 text-white font-bold rounded shadow-sm text-xs flex flex-col items-center justify-center p-2 text-center leading-tight transition-colors"
              >
                <span>LIMPAR</span>
                <span>DADOS</span>
              </button>
            </div>
            <h2 className="text-white text-xs font-semibold uppercase tracking-wider mt-2">Termos Disponíveis</h2>
          </div>
          
          <div className="flex-grow p-4 overflow-y-auto">
            <div className="flex gap-3">
              <div className="flex flex-col gap-2 flex-1">
                {docsCol1.map(doc => (
                   <button 
                     key={doc} 
                     onClick={() => handlePrint(doc)} 
                     className="border border-slate-800 bg-[#1A1D23] hover:bg-slate-800/50 hover:border-blue-500/50 text-slate-300 hover:text-white rounded py-3 px-2 text-[10px] md:text-xs font-medium uppercase shadow-sm flex items-center justify-center text-center h-16 transition-all active:scale-[0.98]"
                   >
                     {doc}
                   </button>
                ))}
              </div>
              <div className="flex flex-col gap-2 flex-1">
                {docsCol2.map(doc => (
                   <button 
                     key={doc} 
                     onClick={() => handlePrint(doc)} 
                     className="border border-slate-800 bg-[#1A1D23] hover:bg-slate-800/50 hover:border-blue-500/50 text-slate-300 hover:text-white rounded py-3 px-2 text-[10px] md:text-xs font-medium uppercase shadow-sm flex items-center justify-center text-center h-16 transition-all active:scale-[0.98]"
                   >
                     {doc}
                   </button>
                ))}
              </div>
            </div>
          </div>
        </div>

      </main>

      {/* --- PRINT VIEW --- */}
      <div className="hidden print:block w-full h-full bg-white text-black p-8 text-sm max-w-[800px] mx-auto absolute top-0 left-0">
        <div className="flex justify-between items-center border-b-2 border-gray-800 pb-4 mb-6">
          <div>
            <h1 className="text-2xl font-black text-gray-900 uppercase">{docType}</h1>
            <p className="text-gray-500 text-xs mt-1">Gerado automaticamente pelo sistema de atendimento</p>
          </div>
          <div className="text-right">
             <div className="text-gray-400 font-bold text-[8px] uppercase tracking-widest leading-none">Grupo</div>
             <div className="text-gray-800 font-black text-2xl tracking-tighter leading-none">equatorial</div>
             <div className="text-gray-400 font-bold text-[8px] uppercase tracking-widest leading-none">Energia</div>
          </div>
        </div>
        
        <div className="mb-6">
          <h2 className="text-sm font-bold uppercase bg-gray-200 px-2 py-1 mb-3 border border-gray-300">Dados do Solicitante</h2>
          <div className="grid grid-cols-2 gap-y-2 gap-x-4 px-2">
            <p className="col-span-2"><strong>Nome do Solicitante:</strong> {data.nomeSolicitante}</p>
            <p><strong>CPF/CNPJ:</strong> {data.cpfCnpj}</p>
            <p><strong>NIS:</strong> {data.nis}</p>
            <p className="col-span-2">
               <strong>RG:</strong> {data.rg} &nbsp;&nbsp;&nbsp; 
               <strong>Órgão Emissor:</strong> {data.orgaoEmissor} &nbsp;&nbsp;&nbsp; 
               <strong>UF:</strong> {data.uf}
            </p>
            <p><strong>Data de Nascimento:</strong> {data.dataNascimento}</p>
            <p><strong>Telefone:</strong> {data.telefone}</p>
            <p className="col-span-2"><strong>Nome da Mãe:</strong> {data.nomeMae}</p>
            <p className="col-span-2"><strong>E-Mail:</strong> {data.email}</p>
          </div>
        </div>

        <div className="mb-6">
          <h2 className="text-sm font-bold uppercase bg-gray-200 px-2 py-1 mb-3 border border-gray-300">Dados da Instalação</h2>
          <div className="grid grid-cols-2 gap-y-2 gap-x-4 px-2">
            <p><strong>Nova UC:</strong> {data.novaUc}</p>
            <p><strong>Parceiro de Negócio Novo:</strong> {data.parceiroNegocioNovo}</p>
            <p><strong>Instalação:</strong> {data.instalacao}</p>
            <p><strong>Leitura do Dia:</strong> {data.leituraDia}</p>
            <p><strong>UC Anterior:</strong> {data.ucAnterior}</p>
            <p><strong>Parceiro de Negócio Anterior:</strong> {data.parceiroNegocioAnterior}</p>
            <p className="col-span-2 mt-2"><strong>Endereço:</strong> {data.endereco}</p>
            <p><strong>Bairro:</strong> {data.bairro}</p>
            <p><strong>Cidade:</strong> {data.cidade}</p>
            <p><strong>CEP:</strong> {data.cep}</p>
            <p><strong>Ponto de Referência:</strong> {data.pontoReferencia}</p>
            <p className="col-span-2 mt-2"><strong>Coordenadas Geográficas:</strong> {data.coordenadasGeografica}</p>
            
            <div className="col-span-2 border-t border-dashed border-gray-300 my-2"></div>
            
            <p><strong>Protocolo:</strong> {data.protocolo}</p>
            <p><strong>Service Request:</strong> {data.servicRequest}</p>
            <p className="col-span-2"><strong>Prazo do Serviço:</strong> {data.prazoServico}</p>
          </div>
        </div>

        <div className="mt-8 text-sm text-justify px-2 leading-relaxed">
          <p>
            Pelo presente termo, o solicitante acima qualificado requer a prestação do serviço de <strong>{docType}</strong> 
            para a unidade consumidora indicada, declarando serem verdadeiras todas as informações aqui prestadas e 
            assumindo inteira responsabilidade civil e criminal por sua veracidade.
          </p>
          <p className="mt-2">
            Estou ciente das normas e condições para a execução deste serviço, conforme regulamentação da ANEEL.
          </p>
        </div>

        <div className="mt-32 flex justify-center break-inside-avoid">
          <div className="text-center w-2/3 border-t border-black pt-2">
            <p className="font-bold">{data.nomeSolicitante || 'Assinatura do Solicitante'}</p>
            <p className="text-xs mt-1">CPF/CNPJ: {data.cpfCnpj}</p>
          </div>
        </div>
      </div>
      
    </div>
  );
}
