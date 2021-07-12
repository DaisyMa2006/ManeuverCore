import {Deserializable} from '../model/deserializable'

export class ExceptionLogBitacoraModel extends Deserializable{
    
    idFuenteErrorLista: number;
    funcionMetodoProcedimiento : string;
    direccionIp : string;
    usuarioPresentaEvento: string;
    codigoError : string;
    mensajeError: string;
    idAplicacionMicroservicio : string;
    tipo: string;
}