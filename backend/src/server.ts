import express, { Router } from "express";
import cors from 'cors'
interface serverOptions {
    routes: Router;
    origin: string | string[];
    port: number;
}

export class Server{
    private readonly port:number;
    private readonly server = express();
    private readonly origin: string | string[];
    constructor(options: serverOptions){
        this.port = options.port;
        this.origin = options.origin;
        this.server.use(express.json());
        this.server.use(cors({origin: this.origin}));
        this.server.use('/api',options.routes);
        this.server.get('/health', (_req, res) => {
            res.status(200).json({ status: 'ok' });
        });
    }

    start(){
        this.server.listen(this.port, ()=>{
            console.log(`server running on port: ${this.port}`);
        });
    }
}
