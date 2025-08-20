export const copyPopup = (params: any) => {
const value = params.value;
  if (typeof value === "string" || typeof value === "number") {
    navigator.clipboard.writeText(value.toString());
    const mouseEvent = params.event as MouseEvent;
    // Create the popup element
    const popup = document.createElement("div");
    popup.innerText = "Copied!";
    popup.style.position = "absolute";
    popup.style.background = "#333";
    popup.style.color = "#fff";
    popup.style.padding = "2px 6px";
    popup.style.borderRadius = "4px";
    popup.style.fontSize = "12px";
    popup.style.zIndex = "1000";
    popup.style.top = `${mouseEvent.clientY - 30}px`;
    popup.style.left = `${mouseEvent.clientX + 10}px`;

    // Append to body
    document.body.appendChild(popup);

    // Remove after 1 second
    setTimeout(() => {
      popup.remove();
    }, 1000);
  }
}