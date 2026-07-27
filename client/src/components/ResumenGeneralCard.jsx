const ResumenGeneralCard = ({ titulo, data, adicional }) => {
    return (
        <div className="resumen-general-card">
            <p>{titulo}</p>
            <h2>{data}</h2>
            <p>{adicional}</p>
        </div>
    )
}

export default ResumenGeneralCard