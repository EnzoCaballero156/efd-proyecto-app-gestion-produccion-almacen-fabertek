const ResumenAreaCard = ({ nombreArea, subtitulo, data, cantidadMateriales, colorClass }) => {
    return (
        <div className={`resumen-area ${colorClass}`}>
            <h1>{nombreArea}</h1>
            <p>{subtitulo}</p>
            <p>{data}</p>
            <p>Materiales: <strong>{cantidadMateriales}</strong></p>
        </div>
    )
}

export default ResumenAreaCard