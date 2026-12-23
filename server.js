import express from 'express'
import dotenv from 'dotenv'
dotenv.config()
const app = express()
const PORT = process.env.PORT || 3000


app.get('/health_check',(req,res)=>{
    res.status(200).send('API RUNNING & HEALTHY')
})

app.get('/tp',(req,res)=>{
        res.status(200).send('tp working!!!!')
})
app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server running on port ${PORT}`);
});