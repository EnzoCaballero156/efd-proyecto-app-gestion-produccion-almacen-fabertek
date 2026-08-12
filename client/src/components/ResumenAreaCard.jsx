const ResumenAreaCard = ({ nombreArea, subtitulo, data, cantidadMateriales }) => {
    return (
        <div className="resumen-area">
            <h1>{nombreArea}</h1>
            <p>{subtitulo}</p>
            <p>{data}</p>
            <p>Materiales: {cantidadMateriales}</p>
        </div>
    )
}

export default ResumenAreaCard