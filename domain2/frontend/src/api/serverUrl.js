// LAB 4: для Kubernetes — API доступне через Ingress на /api
// Значення береться з env змінної або дефолтне для локального запуску
export default process.env.REACT_APP_API_URL || "http://courses.local/api";
