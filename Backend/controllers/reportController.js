const Expense = require("../models/Expense")
const PDFDocument = require("pdfkit")

exports.downloadMonthlyReport = async (req,res)=>{
    try{

        const userId = req.user.id

        let { month, year } = req.query

        // Default to current month if not provided
        const now = new Date()

        month = month || now.getMonth() + 1
        year = year || now.getFullYear()

        const start = new Date(year, month - 1, 1)
        const end = new Date(year, month, 1)

        const expenses = await Expense.find({
            user:userId,
            date:{
                $gte:start,
                $lt:end
            }
        })

        const total = expenses.reduce((sum,e)=>sum+e.amount,0)

        const doc = new PDFDocument()

        res.setHeader(
            "Content-Type",
            "application/pdf"
        )

        res.setHeader(
            "Content-Disposition",
            `attachment; filename=report-${month}-${year}.pdf`
        )

        doc.pipe(res)

        doc.fontSize(22).text("Finance Manager Monthly Report",{align:"center"})
        doc.moveDown()

        doc.fontSize(16).text(`Month: ${month}`)
        doc.text(`Year: ${year}`)
        doc.text(`Total Spending: ₹${total}`)
        doc.moveDown()

        doc.fontSize(16).text("Expenses:")
        doc.moveDown()

        if(expenses.length === 0){
            doc.text("No expenses found for this month.")
        }else{
            expenses.forEach(exp=>{
                doc.fontSize(12).text(
                    `${exp.title} | ₹${exp.amount} | ${exp.category}`
                )
            })
        }

        doc.end()

    }catch(err){
        console.log(err)
        res.status(500).json(err.message)
    }
}