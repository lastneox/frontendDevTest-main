test('jest-dom está cargado', () => {
    document.body.innerHTML = `<div>Hola</div>`;
    const el = document.querySelector('div');
    expect(el).toBeInTheDocument();
});
