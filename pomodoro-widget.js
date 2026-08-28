function mountPomodoroWidget(containerId) {
  const container = document.getElementById(containerId);

  if (!container) {
    console.warn(`No se encontró el contenedor #${containerId}`);
    return;
  }

  container.innerHTML = `
    <span class="tag">Pomodoro</span>

    <div class="pomodoro">
      <span class="pomodoro-time">25:00</span>

      <div class="pomodoro-actions">
        <button class="pomodoro-btn">
          Iniciar
        </button>
      </div>
    </div>
  `;
}