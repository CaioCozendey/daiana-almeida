// ===== Edite aqui os dados =====
export const nutri = {
  nome: 'Daiana Almeida',
  crn: '', // OBRIGATÓRIO antes de publicar, ex.: 'CRN-4 00000000'
  foto: '', // ex.: 'daiana.jpg' (arquivo dentro de public/)
  whatsapp: '5522992934789',
  telefone: '(22) 99293-4789',
  instagram: 'https://www.instagram.com/daialmeida.nutri/',
  endereco: 'R. Voluntários da Pátria, 400, Parque Avenida Pelinca, Campos dos Goytacazes - RJ, 28030-131',
  cidade: 'Campos dos Goytacazes',
}
export const registro = nutri.crn || 'CRN: preencher antes de publicar'
export const zap = (msg = 'Olá, Daiana! Vim pelo site e gostaria de informações sobre consulta.') =>
  `https://wa.me/${nutri.whatsapp}?text=${encodeURIComponent(msg)}`
