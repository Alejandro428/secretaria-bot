# SecretaríaBot

> Asistente virtual conversacional para la secretaría del CIPFP Mislata, construido sobre **AWS Bedrock**.

**Proyecto del Curso de Especialización en Inteligencia Artificial y Big Data — CIPFP Mislata, 2025-2026.**

---

## Sobre el proyecto

SecretaríaBot es un chatbot pensado para resolver las dudas más frecuentes que recibe la secretaría del centro, sin necesidad de que el alumno o futuro candidato tenga que llamar o pasarse en horario de atención.

El bot está apoyado en un **agente de AWS Bedrock** con un conjunto de datos propios sobre el centro (consultas académicas y administrativas). El frontend es una interfaz de chat en React que se comunica con el agente a través de una API Gateway.

## Funcionalidades

El asistente puede ayudar al usuario con:

- **Matrícula**: plazos, documentación, procedimientos.
- **Becas y ayudas al estudio**.
- **Certificados** académicos y de notas.
- **Horarios** de clase (turnos de mañana y tarde).
- **Requisitos de acceso** a Grado Medio y Grado Superior.
- **Anulación de convocatorias**.
- **Oferta formativa** de los ciclos de informática del centro.

## Captura

![Conversación con SecretaríaBot](screenshots/01-conversacion.png)

## Arquitectura

```
+-----------+         +----------------+         +-------------------+         +-------------------------+
|  Usuario  | ----->  | Frontend React | ----->  |  API Gateway      | ----->  |  AWS Bedrock Agent      |
|  (chat)   |         |  (este repo)   |         |  (POST /chat)     |         |  + Knowledge Base       |
+-----------+         +----------------+         +-------------------+         +-------------------------+
```

Cada sesión de chat genera un `sessionId` persistente en `localStorage` para mantener el contexto de conversación.

## Stack técnico

| Capa | Tecnología |
|---|---|
| Frontend | **React 19** (Create React App) |
| Backend / IA | **AWS Bedrock Agents** |
| API | **AWS API Gateway** + **AWS Lambda** |
| Estilos | CSS plano |
| Estado de sesión | `localStorage` con UUID por sesión |

## Cómo correrlo en local

### Requisitos

- Node.js 18 o superior.
- Un endpoint de API Gateway configurado contra un agente de AWS Bedrock con el contrato `{ message, sessionId } -> { response }`.

### Instalación

```bash
# 1. Clonar el repositorio
git clone https://github.com/Alejandro428/secretaria-bot.git
cd secretaria-bot

# 2. Instalar dependencias
npm install

# 3. Crear el archivo de configuracion local
cp .env.example .env
# Editar .env con la URL real del endpoint de API Gateway.

# 4. Arrancar el servidor de desarrollo
npm start
```

La aplicación abrirá en `http://localhost:3000`.

## Estado del proyecto

El agente de AWS Bedrock asociado al curso ha sido desactivado al finalizar el periodo lectivo. El frontend sigue siendo funcional contra cualquier endpoint que respete el contrato del API.

## Estructura

```
src/
  App.js           # Componente principal del chat
  App.css          # Estilos
  index.js         # Punto de entrada de React
public/
  mislata.png      # Logo institucional del centro
  index.html       # HTML base
screenshots/
  01-conversacion.png
```

## Autor

**Alejandro Jiménez Cabrera** — Desarrollador Web Junior, Valencia
- GitHub: [@Alejandro428](https://github.com/Alejandro428)
- Email: alejandrojimenez4286@gmail.com

## Licencia

Proyecto académico desarrollado durante el Curso de Especialización en IA y Big Data.
