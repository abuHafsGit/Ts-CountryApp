import express, { Request, Response, Express } from 'express'
import cors from 'cors'
const app: Express = express()

const port = 3001;

app.use(cors({
    origin: 'http://localhost:5173'
}))


app.get('/', (req: Request, res: Response) => {
    res.status(200).json({
        success: true,
        message: "successfuly get data users ",
        data: [{ name: 'sinan', email: 'sinan@gmail.com', password: '12301' }]
    })

})

app.listen(port, () => {
    console.log('server runnig ')
})