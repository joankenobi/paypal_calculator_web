import { useState, Fragment } from "react";
import { useForm } from "react-hook-form";
import {api, ExcelSchema}  from "../api/Api"


export async function CalculatorPage() {
    const excelData:ExcelSchema = await api.excelToList()

    const { register, handleSubmit, formState: {} } = useForm();

    const [activeComponent, setActiveComponent] = useState('siEnvio');
    const [monto, setMonto] = useState(Number);

    function handleInputChange(event:any) { // Esta función se llama cada vez que el valor del input cambia
        console.log(event);
        setMonto(event.target.value);
    };

    const diaTasa = excelData.bsDollar? Number(excelData.bsDollar) : 34.3 // 1 USDT = 34 Bs para cambios paypal (actualiza constantemente)
    let binanceTasa = excelData.bsDollar? Number(excelData.bsDollar) : 38 // 1 USDT = 38 Bs (actualiza constantemente)
    const ganancia = excelData.profitPercent? Number(excelData.profitPercent) : 10
    const USDTfee = (monto: number) => { return (monto * (1 - (ganancia / 100))) }
    const Zinlifee = (monto: number) => { return (monto * (1 - (ganancia / 100))) }
    
    
    const montoRecibido = (paypalmonto: number, monto: number) => {
        const minus = activeComponent === 'siEnvio' ? true : false 
        let montoRecibido = minus ? paypalmonto : monto
        return montoRecibido
    }
    
    const paypalFee = (monto: number, minus: boolean) => {
        const paypalFeesNum = excelData.paypalFees? Number(excelData.paypalFees) : 0.3
        const paypalmonto = minus ? ((monto * (1 - (5.4 / 100))) - paypalFeesNum) : ((monto * (1 + (5.4 / 100))) + paypalFeesNum)
        return paypalmonto
    }

    const onSubmit = handleSubmit(async data => {
        data.recibido = montoRecibido(paypalFee(monto,true), monto)
        data.USDT = USDTfee(montoRecibido(paypalFee(monto,true), monto))
        data.ZINLI = Zinlifee(montoRecibido(paypalFee(monto,true), monto))
        data.gainUSDT = montoRecibido(paypalFee(monto,true), monto) - data.USDT
        data.gainZINLI = montoRecibido(paypalFee(monto,true), monto) - data.ZINLI
        data.bsEntregados = montoRecibido(paypalFee(monto,true), monto) * diaTasa
        data.usdtCambio = data.bsEntregados / binanceTasa
        data.gainUsdtBs = data.recibido - data.usdtCambio
        data.averageGainBs = (data.gainUsdtBs * data.recibido) / 100

        /** Guardar data*/

        console.log("onSubmit data");
        console.log(data);
    }) // toast es una notificación de exito;

    return (
        <div className="max-w-xl mx-auto">
            <form onSubmit={onSubmit}>

                <h1
                    className="text-3xl font-bold text-center"
                >Calculator</h1>
                <p
                    className="text-center text-lg mt-3 mb-3"
                >Selecciona si envias o saber cuanto quieres recibir en $ PayPal.</p>
                <div>
                    <div>
                        <button
                            onClick={() => setActiveComponent('siEnvio')}
                            className={activeComponent === 'siEnvio' ? "border-orange-500 bg-slate-500 p-3 rounded-lg w-auto mx-3 my-3 mt-3 border-2" : "border-orange-500 bg-slate-500 p-3 rounded-lg w-auto mx-3 my-3 mt-3"}
                        >si envio</button>
                        <button
                            onClick={() => setActiveComponent('paraRecibir')}
                            className={activeComponent !== 'siEnvio' ? "border-orange-500 bg-slate-500 p-3 rounded-lg w-auto mx-3 my-3 mt-3 border-2" : "border-orange-500 bg-slate-500 p-3 rounded-lg w-auto mx-3 my-3 mt-3"}
                        >Para recibir</button>
                    </div>
                    {
                        /** si envio */
                        <Fragment>
                            <div
                                className="bg-zinc-700 p-3 rounded-lg block w-full mb-3"
                            >
                                <input {...register("monto")} type="text" value={monto} onChange={handleInputChange} placeholder="monto"
                                />
                                <label
                                    className="bg-zinc-700"
                                >
                                    USD
                                </label>
                            </div>
                            <div>
                                {
                                    activeComponent === 'siEnvio' ?
                                        <Fragment>
                                            <label
                                                className="bg-zinc-700 p-2 rounded-lg block w-full mb-3"
                                            >
                                                Comisión PayPal: {monto - paypalFee(monto, true)}

                                            </label>
                                            <label
                                                className="bg-zinc-700 p-2 rounded-lg block w-full mb-3"
                                            >
                                                Monto recibido: {montoRecibido(paypalFee(monto,true), monto)}
                                            </label>
                                        </Fragment>
                                        :
                                        <Fragment>
                                            <label
                                                className="bg-zinc-700 p-2 rounded-lg block w-full mb-3"
                                            >
                                                Comisión PayPal: {paypalFee(monto, false) - monto}
                                            </label>
                                            <label
                                                className="bg-zinc-700 p-2 rounded-lg block w-full mb-3"
                                            >
                                                Debe enviar: {paypalFee(monto, false)}
                                            </label>
                                        </Fragment>
                                }
                                <label
                                    className="bg-zinc-700 p-2 rounded-lg block w-full mb-3"
                                >
                                    Tasa del día: {diaTasa}
                                </label>
                            </div>
                            <div
                                className="bg-zinc-700 p-2 rounded-lg block w-full mb-3"
                            >
                                <label
                                >
                                    Recibirás {montoRecibido(paypalFee(monto,true), monto) * diaTasa}
                                </label>
                                <label> BS </label>
                            </div>
                            <div>
                                <div
                                    className=" p-2 rounded-lg block mb-3"
                                >
                                    {
                                        monto ?
                                            <label
                                                className="bg-blue-700 p-2 rounded-lg mb-3"
                                            > {USDTfee(montoRecibido(paypalFee(monto,true), monto))} </label> :
                                            <label
                                                className="bg-blue-700 p-2 rounded-lg mb-3"
                                            > -10% </label>
                                    }
                                    <label> USDT </label>
                                </div>
                                <div
                                    className=" p-2 rounded-lg block mb-3"
                                >
                                    {
                                        monto ?
                                            <label
                                                className="bg-blue-700 p-2 rounded-lg mb-3"
                                            > {Zinlifee(montoRecibido(paypalFee(monto,true), monto))} </label> :
                                            <label
                                                className="bg-blue-700 p-2 rounded-lg mb-3"
                                                > -14% </label>
                                            }
                                    <label> ZINLI </label>
                                </div>
                            </div>
                        </Fragment>
                    }
                    <button type="submit"
                        className="bg-zinc-800 p-2 rounded-lg mb-3"
                    >
                        Cambiar
                    </button>
                </div>
            </form>
        </div>

    )
}