# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

StreamChat is a full-stack AI-powered travel assistant application with two main components:

- **StreamChat-client**: Vue 3 frontend mobile application (port 8080)
- **StreamChat-server**: Koa.js backend API server (port 3001)

## Development Commands

### Frontend (StreamChat-client)
```bash
cd StreamChat-client
npm run dev        # Start development server on localhost:8080
npm run build      # Build for production
npm run preview    # Preview production build
```

### Backend (StreamChat-server)
```bash
cd StreamChat-server
npm run dev        # Start development server with nodemon on localhost:3001
```

## Technology Stack

### Frontend (StreamChat-client)
- **Framework**: Vue 3 with Composition API (`<script setup>`)
- **Language**: TypeScript
- **Build Tool**: Vite with base path "/FunTrip"
- **UI Framework**: Vant 4 (mobile-first UI components)
- **State Management**: Pinia
- **Routing**: Vue Router 4 with hash history
- **Styling**: Less with PostCSS-pxtorem for mobile responsive design
- **Mobile Optimization**: amfe-flexible for responsive scaling
- **Markdown**: marked for rendering AI response content

### Backend (StreamChat-server)
- **Runtime**: Node.js with ES modules
- **Framework**: Koa.js 3
- **Database**: MongoDB with Mongoose ODM
- **AI Integration**: OpenAI SDK (connecting to Alibaba's Qwen model via DashScope API)
- **File Upload**: Multer for handling image uploads
- **Authentication**: Basic user management system
- **Logging**: log4js for structured logging
- **Path Aliases**: `@/` mapped to root directory for imports

## Key Architecture Patterns

### Frontend Architecture
- **Component-based**: Vue 3 single-file components with Composition API
- **State Management**: Centralized state with Pinia stores
- **API Integration**: Axios-based service layer for backend communication
- **Mobile-First**: Responsive design with flexible scaling using amfe-flexible

### Backend Architecture
- **Middleware Pattern**: Koa.js middleware chain for request processing
- **MVC Pattern**: Controllers, models, and routes separation
- **Service Layer**: Abstraction for external API integrations
- **Error Handling**: Centralized error handling and response formatting

## Core Features

### AI Chat System
- **Model**: Qwen-plus via Alibaba DashScope API
- **Streaming**: Real-time streaming responses
- **Tool Calling**: External API integrations (weather, train tickets)
- **Image Analysis**: Upload and analyze images
- **Specialized Prompts**: Travel assistance prompt engineering

### Mobile Features
- **Responsive Design**: Touch-optimized interface using Vant components
- **Chat History**: Persistent conversation management
- **Real-time Data**: Weather and train ticket information
- **Product Showcase**: Goods management and recommendations

## Configuration Requirements

### Environment Variables (Backend)
- Create `.env` file in StreamChat-server directory with:
  - `DASHSCOPE_API_KEY`: Alibaba DashScope API key for AI model access

### Database
- MongoDB connection to `mongodb://localhost/agent`
- Mongoose models for users, chats, and goods

## API Endpoints

- `/chatMessage` - AI chat with streaming responses
- `/uploadFile` - Image upload for AI analysis
- `/queryTrainTicket` - Train ticket information
- `/queryWeather` - Weather information
- `/addGoods`, `/searchGoods`, `/goodsDetail` - Product management
- `/getU`, `/postU` - User management

## File Structure

### Frontend Key Directories
- `src/api/` - API request handlers
- `src/components/` - Reusable Vue components
- `src/views/` - Page components (Home/, Goods/)
- `src/store/` - Pinia state management
- `src/types/` - TypeScript type definitions
- `src/utils/` - Utility functions

### Backend Key Directories
- `config/` - Database, logging, and middleware configuration
- `controller/` - Request handlers (chat, user, goods, tools)
- `model/` - Mongoose data models
- `routes/` - API route definitions
- `utils/` - Utility functions

## Current Limitations

- No formal testing framework implemented
- Basic authentication system (educational purposes)
- No API documentation (Swagger/OpenAPI)
- Environment variables should be properly secured
- No CI/CD pipeline configuration