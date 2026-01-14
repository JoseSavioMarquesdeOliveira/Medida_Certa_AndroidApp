// src/utils/pdfGenerator.js
import * as Print from 'expo-print';
import * as Sharing from 'expo-sharing';
import { Alert } from 'react-native';

const getPdfHtml = (budget, profile) => {
    // Helper to format currency
    const formatCurrency = (value) => `R$ ${parseFloat(value || 0).toFixed(2)}`;

    // Helper to format date
    const formatDate = (dateString) => new Date(dateString).toLocaleDateString();

    // Prestador (Provider) Info
    const providerInfo = `
        <div class="header-section provider-info">
            ${profile.logo_uri ? `<img src="${profile.logo_uri}" class="logo" alt="Logo Empresa" />` : ''}
            <p><strong>Empresa:</strong> ${profile.company_name || 'N/A'}</p>
            <p><strong>Responsável:</strong> ${profile.user_name || 'N/A'}</p>
            ${profile.cpf_cnpj ? `<p><strong>CPF/CNPJ:</strong> ${profile.cpf_cnpj}</p>` : ''}
            ${profile.contact_phone ? `<p><strong>Contato:</strong> ${profile.contact_phone}</p>` : ''}
            ${profile.contact_email ? `<p><strong>Email:</strong> ${profile.contact_email}</p>` : ''}
        </div>
    `;

    // Cliente (Client) Info
    const clientInfo = `
        <div class="header-section client-info">
            <p><strong>Título do Orçamento:</strong> ${budget.title}</p>
            ${budget.client_name ? `<p><strong>Cliente:</strong> ${budget.client_name}</p>` : ''}
            <p><strong>Data:</strong> ${formatDate(budget.created_at)}</p>
        </div>
    `;

    // Services Table
    const services = budget.items.filter(item => item.type === 'service');
    let servicesTable = '';
    if (services.length > 0) {
        servicesTable = `
            <h2>Serviços</h2>
            <table class="items-table">
                <thead>
                    <tr>
                        <th>Nome</th>
                        <th>Descrição</th>
                        <th>Unidade</th>
                        <th>Quant.</th>
                        <th>Valor Unit.</th>
                        <th>Subtotal</th>
                    </tr>
                </thead>
                <tbody>
                    ${services.map(item => `
                        <tr>
                            <td>${item.title}</td>
                            <td>${item.description || ''}</td>
                            <td>${item.unit || ''}</td>
                            <td>${item.quantity}</td>
                            <td>${formatCurrency(item.unit_price)}</td>
                            <td>${formatCurrency(item.subtotal)}</td>
                        </tr>
                    `).join('')}
                </tbody>
            </table>
        `;
    }

    // Products Table
    const products = budget.items.filter(item => item.type === 'product');
    let productsTable = '';
    if (products.length > 0) {
        productsTable = `
            <h2>Produtos</h2>
            <table class="items-table">
                <thead>
                    <tr>
                        <th>Nome</th>
                        <th>Descrição</th>
                        <th>Unidade</th>
                        <th>Quant.</th>
                        <th>Valor Unit.</th>
                        <th>Subtotal</th>
                    </tr>
                </thead>
                <tbody>
                    ${products.map(item => `
                        <tr>
                            <td>${item.title}</td>
                            <td>${item.description || ''}</td>
                            <td>${item.unit || ''}</td>
                            <td>${item.quantity}</td>
                            <td>${formatCurrency(item.unit_price)}</td>
                            <td>${formatCurrency(item.subtotal)}</td>
                        </tr>
                    `).join('')}
                </tbody>
            </table>
        `;
    }

    // Observations
    const observations = budget.observations.filter(obs => !obs.is_internal); // Only show non-internal observations
    let observationsSection = '';
    if (observations.length > 0) {
        observationsSection = `
            <h2>Observações</h2>
            <div class="observations-box">
                ${observations.map(obs => `<p>${obs.text}</p>`).join('')}
            </div>
        `;
    }

    // Financial Summary
    let financialSummary = `
        <div class="financial-summary">
            <p><strong>Subtotal (Itens):</strong> ${formatCurrency(budget.items.reduce((sum, item) => sum + item.subtotal, 0))}</p>
            ${budget.total_discount_value > 0 ? 
                `<p><strong>Desconto Total (${budget.total_discount_type === 'percentage' ? budget.total_discount_value + '%' : formatCurrency(budget.total_discount_value)}):</strong> - ${formatCurrency(budget.items.reduce((sum, item) => sum + item.subtotal, 0) - (budget.grand_total || 0))}</p>` : ''
            }
            <h3 class="grand-total">Total Final: ${formatCurrency(budget.grand_total)}</h3>
        </div>
    `;

    // Full HTML
    return `
        <html>
        <head>
            <meta charset="utf-8">
            <style>
                body {
                    font-family: Arial, sans-serif;
                    margin: 20px;
                    color: #333;
                }
                .header {
                    display: flex;
                    justify-content: space-between;
                    margin-bottom: 30px;
                    border-bottom: 2px solid #eee;
                    padding-bottom: 15px;
                }
                .header-section {
                    width: 48%;
                }
                .logo {
                    max-width: 100px;
                    max-height: 100px;
                    margin-bottom: 10px;
                }
                h1, h2, h3 {
                    color: #102a43;
                }
                h1 {
                    text-align: center;
                    margin-bottom: 20px;
                }
                h2 {
                    border-bottom: 1px solid #ddd;
                    padding-bottom: 5px;
                    margin-top: 25px;
                    margin-bottom: 15px;
                }
                .items-table {
                    width: 100%;
                    border-collapse: collapse;
                    margin-bottom: 20px;
                }
                .items-table th, .items-table td {
                    border: 1px solid #ddd;
                    padding: 8px;
                    text-align: left;
                }
                .items-table th {
                    background-color: #f2f2f2;
                    font-weight: bold;
                }
                .observations-box {
                    border: 1px solid #ddd;
                    padding: 15px;
                    border-radius: 5px;
                    background-color: #f9f9f9;
                }
                .financial-summary {
                    text-align: right;
                    margin-top: 30px;
                    border-top: 2px solid #eee;
                    padding-top: 15px;
                }
                .financial-summary p {
                    margin: 5px 0;
                }
                .grand-total {
                    font-size: 24px;
                    color: #334e68;
                    font-weight: bold;
                    margin-top: 15px;
                }
            </style>
        </head>
        <body>
            <h1>Orçamento - ${budget.title}</h1>
            <div class="header">
                ${providerInfo}
                ${clientInfo}
            </div>
            ${servicesTable}
            ${productsTable}
            ${observationsSection}
            ${financialSummary}
        </body>
        </html>
    `;
};


export const generateAndSharePdf = async (budget, profile) => {
    try {
        const htmlContent = getPdfHtml(budget, profile);

        const { uri } = await Print.printToFileAsync({
            html: htmlContent,
        });

        if (!(await Sharing.isAvailableAsync())) {
            Alert.alert('Erro', 'O compartilhamento não está disponível neste dispositivo.');
            return;
        }

        await Sharing.shareAsync(uri, {
            dialogTitle: `Compartilhar Orçamento: ${budget.title}`,
            mimeType: 'application/pdf',
        });

    } catch (error) {
        console.error("Erro ao gerar ou compartilhar PDF:", error);
        Alert.alert('Erro', 'Não foi possível gerar ou compartilhar o PDF.');
    }
};
