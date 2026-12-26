export interface ExcelSchema {
    bsDollar: string
    paypalFees: string
    profitPercent: string
}

export const api = {
    excelToList: async () => {
        // Fetch the Google Sheet as a TSV file
        const document = await fetch('https://docs.google.com/spreadsheets/d/e/2PACX-1vTKVM0zMCeKdfkuHHTXM3XSUFXeJrNVdeBRiGV1hi39250l34dvtv5-n5jkDjPaHkLlufDFmKtJfhXh/pub?gid=0&single=true&output=tsv',).then((response) => response.text())
        console.log(document, 'document excel')
        // Convert the TSV file to a list of objects, cleaning the first row of columns names
        const rows = document.split('\n').slice(1).map(row => row.trim().split('\t'))
        console.log(rows, 'rows excel')
        const list: ExcelSchema = {
            bsDollar: rows[0][0],
            paypalFees: rows[0][1],
            profitPercent: rows[0][2]
        }
        return list
    }
}
