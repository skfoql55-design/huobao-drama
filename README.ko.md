# 🎬 Huobao Drama - AI 숏드라마 생성 플랫폼

<div align="center">

**TypeScript 풀스택으로 만든 AI 숏드라마 자동 제작 플랫폼**

[![Node Version](https://img.shields.io/badge/Node.js-20+-339933?style=flat&logo=node.js)](https://nodejs.org)
[![Vue Version](https://img.shields.io/badge/Vue-3.x-4FC08D?style=flat&logo=vue.js)](https://vuejs.org)
[![License](https://img.shields.io/badge/License-CC%20BY--NC--SA%204.0-lightgrey.svg)](https://creativecommons.org/licenses/by-nc-sa/4.0/)
[![다운로드](https://img.shields.io/github/v/release/chatfire-AI/huobao-drama?style=flat&logo=github&label=%E4%B8%8B%E8%BD%BD)](https://github.com/chatfire-AI/huobao-drama/releases/latest)

[中英双语](README.md) | [简体中文](README.zh-CN.md) | [English](README.en.md) | [日本語](README.ja.md) | **한국어**

[기능](#-기능) • [빠른 시작](#-빠른-시작) • [그림으로 보는 튜토리얼](#-그림으로-보는-튜토리얼) • [데스크톱 앱](#-데스크톱-앱추천) • [배포 가이드](#-배포-가이드)

<p>
  <a href="https://api.firemux.cn">
    <img src="docs/images/api-key-cta.svg" width="380" alt="FireMux API Key 발급받기" />
  </a>
</p>

<p>
  <a href="https://firemux.cn/#opensource">
    <img src="docs/images/open-source-download-cta.svg" width="380" alt="오픈소스 프로젝트와 다운로드" />
  </a>
</p>

</div>

---

## 📖 프로젝트 소개

Huobao Drama는 AI 기반 숏드라마 자동 제작 플랫폼입니다. 대본 생성, 캐릭터 디자인, 샷 제작부터 영상 합성까지 전 과정을 자동화합니다.

### 🎯 핵심 가치

- **🤖 AI 기반**: 대규모 언어 모델(LLM)이 대본을 분석해 캐릭터, 장면, 샷 정보를 추출합니다
- **🎨 스마트 창작**: AI 이미지 생성으로 캐릭터 이미지와 장면 배경을 만듭니다
- **📹 영상 생성**: 텍스트→영상, 이미지→영상 모델로 샷별 영상을 자동 생성합니다
- **🔄 워크플로**: 아이디어부터 완성본까지, 숏드라마 제작 워크플로 전체를 한곳에서 처리합니다

### 🛠️ 기술 아키텍처

```
frontend/   — Nuxt 3 + Vue 3 + TypeScript (순수 CSS, UI 프레임워크 없음)
backend/    — Hono + Drizzle ORM + Mastra AI Agents + better-sqlite3
backend/workspace/skills/ — Agent 스킬 정의 (SKILL.md, 화면에서 바로 편집 가능)
desktop/    — Electron 데스크톱 앱 (메인 프로세스 + esbuild 패키징 + electron-builder로 dmg/exe 생성)
data/       — 생성된 리소스 파일과 SQLite 데이터베이스
```

---

## ✨ 기능

### 🎭 캐릭터 관리

- ✅ AI로 캐릭터 이미지 생성
- ✅ 캐릭터 일괄 생성
- ✅ 캐릭터 이미지 업로드와 관리

### 🎬 영상 작업

- ✅ AI가 영상 작업을 자동 생성
- ✅ 장면 설명과 영상 프롬프트 생성
- ✅ 작업 단위로 영상 일괄 생성

### 🎥 영상 생성

- ✅ 텍스트→영상 자동 생성
- ✅ FFmpeg로 샷별 합성과 자막 처리
- ✅ 에피소드 전체를 이어 붙여 내보내기

### 📦 리소스 관리

- ✅ 에셋 라이브러리 통합 관리
- ✅ 로컬 저장소 지원
- ✅ 작업 진행 상황 추적

### 🤖 AI Agents

Mastra Agent 4개가 내장되어 있으며, 데이터베이스 설정과 Skill 확장을 지원합니다.

| Agent | 역할 |
|---|---|
| `script_rewriter` | 소설 → 형식을 갖춘 대본으로 재작성 |
| `extractor` | 캐릭터 / 장면 / 소품 자동 추출과 중복 제거 |
| `storyboard_breaker` | 대본 → 샷 시퀀스로 스토리보드 분해 |
| `prompt_generator` | 캐릭터·장면·소품 이미지 프롬프트와 샷 영상 프롬프트 생성 |

### 🌐 다국어 인터페이스

화면에 **중국어 / 영어 / 일본어 / 한국어** 네 가지 언어가 내장되어 있으며, AI가 생성하는 콘텐츠의 언어도 전역으로 설정할 수 있습니다.

### 🔌 여러 제공업체 지원

| 유형 | 지원 제공업체 |
|---|---|
| **텍스트** | OpenAI(호환 API), Gemini |
| **이미지** | OpenAI, Gemini, Volcengine(火山引擎) |
| **영상** | Volcengine Seedance 2.0(표준 / Fast / Mini), MiniMax H3, Alibaba Cloud Bailian(阿里云百炼) Wan 3.0 (Prime / 표준) |

---

## 🚀 빠른 시작

### 📋 요구 사항

| 소프트웨어 | 버전 | 설명 |
|---|---|---|
| **Node.js** | 20+ | 프런트엔드·백엔드 실행 환경 |
| **npm** | 9+ | 패키지 관리 도구 |

> **데이터베이스 설치 불필요**: SQLite가 내장되어 있습니다(단일 파일, 프로젝트 데이터 디렉터리에 저장). 별도의 데이터베이스 서비스를 설치할 필요가 없습니다.
> **FFmpeg 설치 불필요**: `ffmpeg-static` / `ffprobe-static` npm 패키지로 바이너리를 내장하므로 바로 사용할 수 있습니다.

### ⚙️ 환경 변수

설정 파일 없이 환경 변수로 설정합니다. 모든 항목에 기본값이 있어 로컬 개발 시에는 아무것도 설정하지 않고 바로 시작할 수 있습니다.

| 변수 | 기본값 | 설명 |
|---|---|---|
| `SQLITE_PATH` | `<저장소 루트>/data/huobao.sqlite3` | SQLite 데이터베이스 파일 위치 |
| `PORT` | `5679` | 백엔드 서비스 포트 |
| `STORAGE_PATH` | `<저장소 루트>/data/static` | 생성 파일 저장 디렉터리 |
| `HUOBAO_DATA_DIR` | — | 데스크톱 앱에서 Electron 메인 프로세스가 주입(userData 데이터 루트) |
| `WORKSPACE_PATH` | `backend/workspace` | Agent 스킬·프롬프트 디렉터리(데스크톱 앱은 userData의 쓰기 가능한 사본을 가리킴) |
| `FRONTEND_DIST` | `frontend/dist` | 프런트엔드 정적 빌드 결과물 디렉터리 |
| `FFMPEG_BIN` / `FFPROBE_BIN` | npm 내장 바이너리 | 직접 지정할 ffmpeg/ffprobe 실행 파일 경로 |
| `PUBLIC_BASE_URL` | — | Seedance가 로컬 참조 리소스를 불러올 때 필요한 공개 주소(서버 배포용) |

> **참고**: AI 서비스의 API Key, Base URL, 모델 파라미터는 모두 웹 화면의 「설정」 페이지에서 입력하며 데이터베이스에 저장됩니다. 설정 파일이나 환경 변수로 관리하지 않습니다.

### 📥 의존성 설치

```bash
# 프로젝트 클론
git clone https://github.com/chatfire-AI/huobao-drama.git
cd huobao-drama

# 백엔드 의존성 설치
cd backend && npm install

# 프런트엔드 의존성 설치
cd ../frontend && npm install
```

### 🎯 프로젝트 실행

#### 방법 1: 개발 모드(추천)

프런트엔드와 백엔드를 따로 실행하며, 핫 리로드를 지원합니다.

```bash
# 터미널 1: 백엔드 실행
cd backend
npm run dev

# 터미널 2: 프런트엔드 실행
cd frontend
npm run dev
```

- 프런트엔드 주소: `http://localhost:3013`
- 백엔드 API: `http://localhost:5679/api/v1`
- 프런트엔드가 `/api`와 `/static` 요청을 백엔드로 자동 프록시합니다

#### 방법 2: 단일 서비스 모드

백엔드가 API와 프런트엔드 정적 파일을 함께 제공합니다.

```bash
# 1. 프런트엔드 빌드
cd frontend && npm run generate

# 2. 빌드 결과물을 백엔드가 읽는 디렉터리로 복사 (generate 결과물은 .output/public에 생기며, 백엔드는 frontend/dist만 읽음)
cp -r .output/public dist

# 3. 백엔드 실행
cd ../backend && npm start
```

접속 주소: `http://localhost:5679`

### 🗄️ 데이터베이스

SQLite(`better-sqlite3` + WAL 모드)가 내장되어 있습니다. 데이터베이스 테이블은 처음 실행할 때 자동으로 만들어지며(DDL과 시드 데이터를 멱등하게 재실행), 기본 파일 위치는 `data/huobao.sqlite3`입니다. `SQLITE_PATH`로 위치를 바꿀 수 있습니다. 데스크톱 앱의 데이터는 사용자 데이터 디렉터리(`~/Library/Application Support/HuobaoDrama/data/`)에 저장됩니다.

이전 버전(MySQL)의 데이터를 옮기는 방법은 다음과 같습니다.

**실행 시 자동 마이그레이션(추천)**: MySQL(`DATABASE_URL` 또는 `MYSQL_HOST`)을 명시적으로 설정했고 SQLite가 비어 있으면, 백엔드가 실행될 때 이를 감지해 모든 테이블을 한 번에 가져옵니다. 테이블마다 행 수를 검증하고, 단일 트랜잭션으로 원자적으로 기록하며, 실패하면 자동 롤백한 뒤 다음 실행 때 다시 시도합니다. 성공하면 `.mysql-imported` 표시 파일을 남겨 중복 실행을 막습니다. `MYSQL_AUTO_IMPORT=false`로 끌 수 있습니다.

```bash
# 수동으로 실행할 수도 있음 (대상 DB가 비어 있지 않으면 --force 필요, 쓰기 전 자동 백업)
cd backend && npx tsx scripts/import-mysql-to-sqlite.ts
```

> 마이그레이션은 데이터베이스 행만 옮깁니다. 기존 배포의 `data/static/` 아래 이미지·영상 등 미디어 파일은 직접 복사해야 하며, 그러지 않으면 이전 에셋에 접근할 수 없습니다.

### 🔑 처음 사용할 때: AI 서비스 설정

실행 후 모든 AI 기능(텍스트/이미지 생성/영상)을 쓰려면 먼저 모델 서비스를 설정해야 합니다. 설정하지 않으면 페이지 상단에 안내 배너가 표시됩니다.

1. 「설정」 페이지를 엽니다
2. 「화바오 빠른 설정」에 Huobao API Key를 붙여 넣으면([api.firemux.cn에서 발급](https://api.firemux.cn)) 텍스트·이미지·영상 추천 설정 세 가지가 버튼 하나로 등록됩니다
3. 또는 「수동 템플릿」으로 제공업체별로 하나씩 추가할 수 있으며, 연결 테스트도 지원합니다

설정을 마치면 배너가 자동으로 사라지고, 바로 에피소드를 만들어 제작을 시작할 수 있습니다.

---

## 🎬 영상 튜토리얼

5분 분량의 전체 실습 데모입니다. AI 서비스 설정과 프로젝트·에피소드 생성에서 시작해, 소설을 대본으로 재작성하고, 캐릭터·장면·소품을 추출해 이미지를 일괄 생성하고, 스토리보드를 분해해 멀티모달 영상을 만든 뒤, FFmpeg로 자막을 입혀 합성하고 CapCut(剪映) 초안으로 내보내는 과정까지 모두 담았습니다.

<p align="center">
  <a href="https://installer.firemux.site/huobao-drama/tutorial/huobao-drama-tutorial.mp4" target="_blank" rel="noopener">
    <img src="docs/images/tutorial-video-cover.jpg" alt="Huobao Drama 전체 사용 튜토리얼 영상" width="800">
  </a>
</p>

<p align="center">
  <a href="https://installer.firemux.site/huobao-drama/tutorial/huobao-drama-tutorial.mp4" target="_blank" rel="noopener">▶️ 전체 영상 튜토리얼 보기(1080P · 04:56 · 중국어 음성과 자막)</a>
</p>

<details>
<summary>📋 영상 챕터 타임라인</summary>

| 시간 | 챕터 | 설명 |
| :--- | :--- | :--- |
| `00:00` | 오프닝 개요 | 네 단계로 끝내는 원스톱 숏드라마 제작 흐름 개요 |
| `00:16` | 01 · 시스템 설정 | 텍스트/이미지/영상 AI 서비스 설정, 화풍 프리셋, Agent 프롬프트와 스토리지 중계 |
| `01:00` | 02 · 프로젝트 생성 | 3D 애니 프로젝트를 새로 만들고 에피소드를 추가해 작업 공간으로 이동 |
| `01:25` | 03 · 대본 작성 | 원문 입력, AI로 표준 샷 대본 재작성, 이전 스냅샷으로 되돌리기 |
| `02:09` | 04 · 에셋 제작 | 캐릭터/장면/소품 원클릭 추출, 이미지 일괄 생성, 캐릭터 삼면도와 스타일링/음색 관리 |
| `03:09` | 05 · 샷과 영상 | 스토리보드 분해, `@캐릭터/@장면` 프롬프트 참조, 일괄 생성 확인, 작업 패널, 여러 버전 생성 결과 비교 |
| `04:10` | 06 · 합성과 내보내기 | 대사 자막 입히기 켜기, FFmpeg 실시간 이어 붙이기, SRT/ASS 자막과 CapCut 초안 `.zip` 내보내기 |

</details>

---

## 📖 그림으로 보는 튜토리얼

소설에서 완성본까지 전체 제작 과정입니다. 왼쪽 진행 표시줄이 항상 현재 단계를 알려 주니 그대로 따라가면 됩니다.

### 1단계 · 프로젝트 생성

홈에서 「새 프로젝트」를 누르고 작품 이름을 입력한 뒤 **화면 비율**(가로 16:9 / 세로 9:16, 생성 후 변경 불가)과 **화풍**(3D / 실사 등, 전체 이미지 생성 프롬프트에 영향)을 선택합니다.

<p align="center">
  <img src="docs/screenshots/02-create-drama.png" alt="새 프로젝트" width="800">
</p>

프로젝트 카드가 곧 프로젝트 목록입니다. 언제든 눌러 이어서 작업할 수 있습니다.

<p align="center">
  <img src="docs/screenshots/01-projects.png" alt="프로젝트 목록" width="800">
</p>

### 2단계 · AI 서비스 설정(최초 1회)

설정 페이지의 「화바오 빠른 설정」에 API Key를 붙여 넣으면 추천 설정 세 가지가 버튼 하나로 등록됩니다. 또는 「수동 템플릿」으로 제공업체별 모델을 직접 고를 수 있습니다(현재 모델은 상단 바에서 언제든 바꿀 수 있습니다. 5단계 참고).

<p align="center">
  <img src="docs/screenshots/03-settings-quick.png" alt="AI 서비스 설정" width="800">
</p>

### 3단계 · 대본 단계

에피소드 작업 공간에 들어가 먼저 **원문**(소설 텍스트)을 붙여 넣고, 「AI 재작성」을 눌러 촬영용 대본을 만듭니다. AI가 에피소드별로 나누고 장면과 캐릭터를 표시해 줍니다. 재작성할 때는 텍스트 모델을 바꾸거나 어조를 조정할 수도 있습니다. 마음에 들면 「저장하고 제작으로 이동」을 누릅니다.

<p align="center">
  <img src="docs/screenshots/05-script.png" alt="대본 단계" width="800">
</p>

### 4단계 · 에셋 제작

대본에서 **추출**을 실행하면 캐릭터 / 장면 / 소품 목록이 자동으로 만들어집니다. 항목마다 「이미지 생성」을 눌러 일관성 유지용 참조 이미지를 만듭니다(일괄 생성도 가능). 생성된 에셋 이미지는 이후 영상 생성 때 참조 에셋으로 주입됩니다.

<p align="center">
  <img src="docs/screenshots/06-assets.png" alt="에셋 제작" width="800">
</p>

### 5단계 · 샷과 영상

「영상 제작」 페이지에서 먼저 **스토리보드 분해**를 실행합니다(AI가 컷 리듬에 맞춰 샷을 나누고 영상 프롬프트를 생성). 그다음:

- 상단 바에서 이번에 쓸 **영상 모델**(Seedance / Wan 3.0 / MiniMax…)을 고릅니다. 해상도와 길이 옵션이 모델에 맞춰 함께 바뀝니다
- 오른쪽에서 샷마다 프롬프트를 확인하고 다듬습니다(`@캐릭터명`은 참조 이미지에 자동 연결)
- 「영상 일괄 생성」을 눌러 작업을 시작합니다. 실패한 작업은 「실패 항목 재시도」로 한 번에 다시 돌릴 수 있습니다

<p align="center">
  <img src="docs/screenshots/07-storyboard.png" alt="스토리보드 분해" width="800">
</p>

<p align="center">
  <img src="docs/screenshots/08-videos.png" alt="영상 생성" width="800">
</p>

### 6단계 · 이어 붙여 내보내기

샷을 선택하고(마우스를 올리면 샷별 영상을 미리 볼 수 있음) 「이어 붙이기 시작」을 누르면, FFmpeg가 에피소드 완성본으로 자동 합성합니다. 온라인 재생과 다운로드를 지원합니다. 마친 뒤 「완료로 표시」를 누르면 왼쪽 진행 표시줄에 불이 들어옵니다.

<p align="center">
  <img src="docs/screenshots/09-export.png" alt="이어 붙여 내보내기" width="800">
</p>

에피소드 목록에서는 각 에피소드의 제작 상태를 언제든 확인할 수 있습니다. 「제작으로 이동」을 눌러 끝내지 못한 에피소드를 이어서 작업하세요.

<p align="center">
  <img src="docs/screenshots/04-episodes.png" alt="에피소드 목록" width="800">
</p>

---

## 📦 배포 가이드

### 🖥️ 데스크톱 앱(추천)

**⬇️ 미리 빌드된 설치 파일 다운로드: [macOS Apple Silicon](https://installer.firemux.site/huobao-drama/v4.0.11/HuobaoDrama-4.0.11-arm64.dmg) · [macOS Intel](https://installer.firemux.site/huobao-drama/v4.0.11/HuobaoDrama-4.0.11.dmg) · [Windows x64](https://installer.firemux.site/huobao-drama/v4.0.11/HuobaoDrama.Setup.4.0.11.exe) · [GitHub Releases(해외)](https://github.com/chatfire-AI/huobao-drama/releases/latest)**

| 플랫폼 | 다운로드 파일 |
|---|---|
| macOS(Apple Silicon, M 시리즈) | `HuobaoDrama-4.0.11-arm64.dmg` |
| macOS(Intel) | `HuobaoDrama-4.0.11.dmg` |
| Windows | `HuobaoDrama.Setup.4.0.11.exe` |

> 중국 본토 사용자는 Tencent Cloud 미러의 직접 링크로 내려받으세요(중국 본토에서는 GitHub 접속이 불안정합니다). 앱 내 업데이터도 중국 본토 미러를 먼저 쓰고, 안 되면 GitHub로 대체합니다.

**명령줄 설치(추천, 별도 복구 불필요)**: curl로 내려받으면 macOS 격리(quarantine) 속성이 붙지 않으므로, 설치 후 더블클릭하면 바로 열리고 「손상됨」 경고도 뜨지 않습니다(Apple Silicon은 `arm64` 파일명을 해당 버전으로 바꾸고, Intel은 접미사 없는 dmg를 씁니다).

```bash
curl -L -o /tmp/HuobaoDrama.dmg https://installer.firemux.site/huobao-drama/v4.0.11/HuobaoDrama-4.0.11-arm64.dmg \
  && hdiutil attach -nobrowse /tmp/HuobaoDrama.dmg \
  && cp -R /Volumes/HuobaoDrama*/HuobaoDrama.app /Applications/ \
  && hdiutil detach /Volumes/HuobaoDrama*
```

빌드할 필요가 없습니다. dmg/exe를 내려받아 바로 설치하면 되고, 이미 설치한 클라이언트는 내장 업데이터로 자동 업그레이드됩니다. (소스에서 직접 패키징하려면 아래 명령을 참고하세요.)

더블클릭으로 설치해 바로 쓰는 데스크톱 앱(macOS + Windows)입니다. 데이터베이스(SQLite), 생성된 미디어 파일, Agent 스킬은 모두 사용자 데이터 디렉터리에 저장되므로 앱을 삭제해도 데이터는 남습니다.

```bash
# 원클릭 패키징 (프런트엔드 generate → 백엔드 esbuild → electron-builder)
npm run dist        # macOS dmg (arm64 + Intel)
npm run dist:win    # Windows NSIS 설치 프로그램 (win-x64, macOS에서 크로스 패키징 가능)

# 빌드 결과물
# desktop/release/HuobaoDrama-<버전>-arm64.dmg        (Apple Silicon)
# desktop/release/HuobaoDrama-<버전>.dmg              (Intel)
# desktop/release/HuobaoDrama Setup <버전>.exe        (Windows)
```

설치 안내:

- 서명되지 않은 macOS 패키지는 처음 열 때 「앱이 손상되었기 때문에 열 수 없습니다」라는 경고가 뜰 수 있습니다(Apple Silicon에서 흔함). 파일이 손상된 것이 아니라 Gatekeeper 격리 속성 때문입니다. 다음 두 방법 중 하나로 해결하세요.
  1. **dmg에 들어 있는 복구 스크립트**: 앱을 「응용 프로그램」으로 끌어다 놓은 뒤, dmg 창 아래쪽의 「如提示已损坏请双击我.command」(**'손상됨' 경고가 뜨면 더블클릭하라는 뜻**) 파일을 더블클릭하면 자동으로 복구됩니다.
  2. 또는 터미널에서 `sudo xattr -cr /Applications/HuobaoDrama.app`을 실행합니다.

  복구는 한 번만 하면 됩니다. 이후에는 아이콘을 더블클릭해 실행할 수 있고, 앱 내 자동 업데이트에도 영향이 없습니다.
- 서명되지 않은 Windows 패키지는 SmartScreen에서 「추가 정보 → 실행」을 선택해야 합니다
- 사용자 데이터 디렉터리: `~/Library/Application Support/HuobaoDrama/`(데이터베이스, 생성된 미디어, 화면에서 편집한 스킬 사본)
- FFmpeg/FFprobe 바이너리가 내장되어 있어 시스템에 설치할 필요가 없습니다
- Electron은 37.x로 고정되어 있습니다. better-sqlite3의 win32 사전 빌드가 지원하는 가장 높은 ABI가 이 버전이기 때문입니다(컴파일 없이 크로스 패키징하기 위한 핵심 조건)
- 앱 안에서 외부 링크(예: 「api.firemux.cn에서 Key 발급받기」)를 누르면 시스템 브라우저로 바로 열립니다

#### 🔄 앱 내 업데이트(Apple 서명 불필요)

데스크톱 앱에는 업데이터가 내장되어 있습니다. Tauri와 같은 방식으로, macOS에서는 앱 디렉터리를 교체하고 Windows에서는 사일런트 설치를 하며, 로컬에서 sha256으로 검증합니다. 새 버전 배포 절차는 다음과 같습니다.

```bash
# 1. desktop/package.json의 version을 바꾼 뒤 패키징
npm run dist        # macOS(dmg + 업데이트용 zip 생성)
npm run dist:win    # Windows(Setup.exe 생성)

# 2. 버전 매니페스트 release/latest.json 생성(플랫폼별 빌드 결과물의 sha256 포함)
cd desktop && npm run feed

# 3. 배포: latest.json + 설치 파일 + zip을 GitHub Release에 업로드(태그 형식 예: v1.0.1)
```

설치된 클라이언트는 실행 후 매니페스트를 자동으로 확인하며(「설정 → 업데이트 정보」에서 직접 확인할 수도 있습니다), 새 버전이 있으면 다운로드와 설치를 안내합니다. 매니페스트 주소를 바꾸려면 `HUOBAO_UPDATE_FEED` 환경 변수를 지정합니다.

데스크톱 앱 개발·디버깅:

```bash
npm run build:frontend   # 프런트엔드 정적 빌드 결과물(frontend/.output/public)
cd desktop && npm run dev  # 백엔드 bundle을 패키징하고 Electron 창으로 실행
```

> 알려진 제한: Seedance 영상 모델이 로컬 참조 리소스를 사용하려면 공개 주소인 `PUBLIC_BASE_URL`이 필요합니다. 데스크톱 앱에는 외부에서 접근할 수 있는 주소가 없으므로 이 경우 명확한 중국어 오류 메시지가 표시됩니다. 텍스트→영상, 이미지 생성 등 나머지 기능에는 영향이 없습니다.

---

### 🏭 서버 배포

```bash
# 1. 프런트엔드 빌드
cd frontend && npm run generate

# 2. 빌드 결과물 복사(generate 결과물은 frontend/.output/public에 생성되지만 백엔드는 frontend/dist만 읽음. 이 단계를 빼면 API는 정상이어도 페이지가 404)
cp -r .output/public dist && cd ..

# 3. 백엔드 실행
cd backend && npm start
```

서버에 업로드해야 하는 파일:

```
backend/                    # 백엔드 소스 코드 + node_modules
backend/workspace/skills/   # Agent 스킬 파일
frontend/dist/              # 프런트엔드 빌드 결과물
data/                       # 데이터 디렉터리(최초 실행 시 자동 생성)
```

#### Nginx 리버스 프록시

```nginx
server {
    listen 80;
    server_name your-domain.com;

    # 참조 영상/오디오 업로드 최대 50MB
    client_max_body_size 100m;

    # 생성된 이미지/영상은 Node를 거치지 않고 디스크에서 바로 제공: sendfile 제로 카피 + 장기 캐시
    # (결과물은 uuid로 이름 붙고 내용이 바뀌지 않으므로 immutable 캐시를 안전하게 적용 가능)
    location /static/ {
        alias /path/to/huobao-drama/data/static/;
        sendfile on;
        tcp_nopush on;
        expires 1y;
        add_header Cache-Control "public, immutable";
    }

    location / {
        proxy_pass http://localhost:5679;
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
    }
}
```

> 미디어 로딩 최적화: 이미지를 생성하면 백엔드가 목록 화면용 400px 썸네일(`*_thumb.webp`)을 자동으로 만들고, 영상에서는 포스터 프레임(`*_poster.jpg`)을 추출해 커버로 씁니다. 프런트엔드는 큰 이미지를 열거나 영상을 재생할 때만 원본 파일을 불러옵니다. 기존 파일은 `backend/`에서 `npm run backfill-artwork`를 실행하면 썸네일과 포스터를 한 번에 만들어 둘 수 있습니다.

### 🐳 Docker 배포(앱 내 업데이트 포함)

**방법 1: 사전 빌드 이미지(클론·빌드 불필요)**: 멀티 아키텍처 이미지(`linux/amd64` + `linux/arm64`)이므로 x86 서버와 ARM 기기에 맞는 이미지가 자동으로 선택됩니다.

```bash
docker pull huobao/huobao-drama:4.0.6

docker run -d \
  --name huobao-drama \
  -p 5679:5679 \
  -v huobao-data:/app/data \
  --restart unless-stopped \
  huobao/huobao-drama:4.0.6
```

**방법 2: docker compose(소스 빌드 + Watchtower 앱 내 업데이트)**: 루트 디렉터리에 통합 `Dockerfile`(프런트엔드 generate + 백엔드 의존성/런타임의 3단계 빌드, 백엔드는 서버 배포와 마찬가지로 tsx로 실행)과 `docker-compose.yml`(앱 + Watchtower)이 들어 있습니다.

```bash
# 1. 환경 설정(Watchtower 토큰은 app과 watchtower 양쪽이 반드시 같아야 함)
cp .env.example .env   # WATCHTOWER_TOKEN 수정

# 2. 빌드 및 실행(배포 시 버전 번호를 주입해 「업데이트 정보」에서 비교하는 데 사용)
HUOBAO_VERSION=4.0.5 docker compose up -d --build

# 3. http://localhost:5679 접속
```

- **데이터 영속화**: 명명된 볼륨 `huobao-data`를 `/app/data`에 마운트합니다(SQLite + 생성된 이미지/영상 + workspace/skills). 이미지를 업데이트해도 데이터는 사라지지 않습니다.
- **앱 내 업데이트**: compose에는 [Watchtower](https://containrrr.dev/watchtower/) 사이드카가 포함되어 있습니다(`--label-enable`로 표시된 컨테이너만 업데이트, `--cleanup`으로 이전 이미지 정리, 하루 한 번 자동 확인). 설정 페이지의 「업데이트 정보」에서 새 버전을 확인하고 「지금 업데이트」를 누르면, 백엔드가 Watchtower HTTP API를 호출해 새 이미지를 받아 컨테이너를 다시 만듭니다. 몇 분 뒤 페이지를 새로 고치면 됩니다.
- **수동 모드**: `docker-compose.yml`에서 app의 `HUOBAO_WATCHTOWER_*` 환경 변수 두 개(또는 watchtower 서비스 전체)를 지우면, 「업데이트 정보」는 새 버전 알림과 수동 명령 `docker compose pull && docker compose up -d` 안내만 보여 줍니다.
- **이미지 배포**: `docker buildx build --platform linux/amd64,linux/arm64 --build-arg HUOBAO_VERSION=x.y.z -t huobao/huobao-drama:x.y.z -t huobao/huobao-drama:latest --push .`를 실행합니다. 버전 매니페스트는 데스크톱 앱과 같은 GitHub Releases의 `latest.json`을 씁니다(`HUOBAO_UPDATE_FEED`로 덮어쓸 수 있음).

---

## 🎨 기술 스택

### 백엔드

- **런타임**: Node.js 20+
- **웹 프레임워크**: Hono
- **ORM**: Drizzle ORM + better-sqlite3(WAL 모드)
- **AI Agent**: Mastra + AI SDK (OpenAI compatible)
- **영상 처리**: FFmpeg (fluent-ffmpeg + 내장 바이너리)
- **이미지 처리**: Sharp

### 데스크톱

- **셸**: Electron(utilityProcess에서 백엔드 실행, BrowserWindow에서 동일 출처로 로드)
- **패키징**: esbuild(백엔드 단일 파일 bundle) + electron-builder(dmg arm64/x64, NSIS win-x64)

### 프런트엔드

- **프레임워크**: Nuxt 3 (SPA 모드)
- **언어**: Vue 3 + TypeScript
- **라우팅**: 파일 기반 라우팅 (Vue Router 4)
- **스타일**: 순수 CSS + CSS Variables
- **아이콘**: Lucide Vue
- **다국어**: vue-i18n(중국어 / 영어 / 일본어 / 한국어)

---

## 📝 자주 묻는 질문

### Q: 데스크톱 앱 데이터는 어디에 저장되나요?

A: `~/Library/Application Support/HuobaoDrama/data/`(SQLite 데이터베이스 + 생성된 이미지/영상)에 저장됩니다. 화면에서 편집한 스킬 사본은 `data/`와 나란히 있는 `workspace/` 디렉터리에 있습니다. 개발 모드에서는 저장소의 `data/` 디렉터리를 사용합니다.

### Q: 이전 버전의 MySQL 데이터를 SQLite로 옮기려면 어떻게 하나요?

A: MySQL에 접속할 수 있는 상태(환경 변수 또는 `backend/.env`)에서 `cd backend && npx tsx scripts/import-mysql-to-sqlite.ts`를 실행합니다. 스크립트가 테이블을 자동으로 만들고, 테이블별로 가져온 뒤 행 수를 검증합니다(대상 DB가 비어 있지 않으면 `--force`를 붙여야 하며, 쓰기 전에 자동으로 백업합니다).

### Q: FFmpeg가 설치되어 있지 않거나 찾을 수 없다고 나오나요?

A: 따로 설치할 필요가 없습니다. 프로젝트에 `ffmpeg-static` / `ffprobe-static` 바이너리가 내장되어 있습니다(데스크톱 앱은 패키지에 포함). 시스템 `PATH`에 있는 FFmpeg와도 충돌하지 않으며, `FFMPEG_BIN`/`FFPROBE_BIN`으로 경로를 직접 지정할 수도 있습니다.

### Q: 페이지 상단에 「아직 모델이 설정되지 않았습니다」라는 안내가 뜨나요?

A: 처음 배포했을 때 나오는 정상적인 안내입니다. 「설정」 페이지로 가서 「화바오 빠른 설정」에 API Key를 붙여 넣어 버튼 하나로 등록하거나, 「수동 템플릿」에서 제공업체별로 추가하세요. 텍스트·이미지·영상 세 종류 모두 활성화된 설정이 생기면 배너가 자동으로 사라집니다.

### Q: 프런트엔드가 백엔드 API에 연결되지 않나요?

A: 백엔드가 실행 중인지, 포트가 맞는지 확인하세요. 개발 모드의 프런트엔드 프록시 설정은 `frontend/nuxt.config.ts`에 있습니다.

### Q: 데이터베이스 테이블이 생성되지 않았나요?

A: 백엔드는 처음 실행될 때 모든 테이블을 자동으로 만듭니다. 로그에서 초기화가 성공했는지 확인하세요.

---

## 📋 업데이트 내역

### v4.0.0 (2026-08)

#### 🖥️ 데스크톱 앱 + 데이터베이스 마이그레이션

- Electron 데스크톱 앱(macOS dmg, arm64/x64 듀얼 아키텍처)
  - 더블클릭으로 설치하고 바로 사용: 포트 자동 선택, 단일 인스턴스 잠금, 크래시가 격리되는 백엔드 자식 프로세스
  - 사용자 데이터 분리: SQLite DB / 생성된 미디어 / 스킬 사본을 모두 userData 디렉터리에 저장
  - FFmpeg/FFprobe를 패키지에 내장해 배포, workspace 스킬 템플릿은 첫 실행 시 복사하고 업그레이드 시에는 빠진 것만 채우며 덮어쓰지 않음
- 데이터베이스를 MySQL에서 SQLite(better-sqlite3 + WAL)로 완전히 이전
  - 비즈니스 코드 변경 없음(Drizzle 쿼리 계층은 그대로 이식 가능), DDL은 멱등하게 재실행
  - 일회성 가져오기 스크립트 `import-mysql-to-sqlite.ts` 추가(테이블별 행 수 검증 + 자동 백업)
- 백엔드를 esbuild로 단일 파일 패키징(externals: sharp/better-sqlite3/ffmpeg 바이너리 패키지)
- Docker/MySQL 배포 방식 제거(git 기록에서 되찾을 수 있음)

### v3.1.0 (2026-09)

- Alibaba Cloud Bailian Wan 3.0 영상 모델 추가(Prime / 표준, 공식 input.media/parameters 입력 파라미터 지원)
- 작업 공간 상단 바에 해상도 선택기 추가, 제공업체별 네이티브 해상도 옵션 표시(Seedance 480p/720p, MiniMax 768P/2K, Wan 480P/720P/1080P)
- 기본 영상 모델을 Seedance 2.0 Mini로 변경
- 영상 모델 전환 시 제공업체/모델이 어긋나 생성 오류가 나던 문제 수정
- 일괄 영상 생성: 선택 모드 + 생성 전 확인(샷 수/총 길이/모델/해상도), 실패한 작업은 원클릭으로 재시도
- 샷 길이를 영상 생성 파라미터 영역에서 바로 편집·저장, 단일/일괄 생성에 똑같이 적용
- 실존 인물/민감 콘텐츠 심사에 실패하면 다른 모델로 바꿔 재시도하도록 안내

### v3.0.0 (2026-08)

#### 🚀 배포 및 사용성 개선

- Docker 배포 준비 개선
  - MySQL / 앱 헬스 체크, 데이터베이스가 준비된 뒤 앱 시작
  - 데이터베이스 초기화 재시도 추가, 컨테이너 오케스트레이션 환경에서 첫 배포 시 수동 개입 불필요
  - 시스템 FFmpeg 의존성 제거, 내장 바이너리로 완전히 전환
  - Agent skills 디렉터리를 volume으로 영속화(설정 페이지에서 편집한 내용 유지)
  - `docker/init.sql` 및 내보내기 스크립트 추가(DBA 검토 / 테이블 사전 생성용)
- 첫 사용 안내
  - AI 서비스가 설정되지 않았으면 모든 페이지 상단에 배너를 띄우고 설정 페이지로 안내
  - 설정 페이지에 「화바오 빠른 설정」 추가: Key 하나로 텍스트/이미지/영상 추천 설정 세 개를 등록
  - 모델 미설정 오류 메시지를 중국어로 바꾸고 설정 페이지로 안내
- 기본 영상 모델을 Seedance 2.0 Fast로 변경
- 제공업체 정리: OpenAI / Gemini / Volcengine만 유지
- 작업 공간: 작업 목록 패널, 파이프라인 주요 단계 상태, 선택적 이어 붙이기(이어 붙이기 전에 영상 파일이 있는지 확인)
- 에셋 라이브러리 개편, @멘션 개선, 에피소드 목록 재구성

### v2.0.0 (2026-04)

#### 🚀 주요 업데이트

- 프로젝트 전체를 TypeScript 기술 스택으로 이전
  - 백엔드: Hono + Drizzle ORM + mysql2
  - 프런트엔드: Nuxt 3 + Vue 3
  - AI Agent: Mastra 프레임워크
- 에피소드 작업 공간 UI와 제작 흐름 재설계
  - 더 컴팩트한 콘솔 레이아웃
  - 샷 편집 영역 재설계
  - 샷 이미지·영상·합성·내보내기 화면 재설계
- Docker 배포 지원 추가, 프런트엔드와 백엔드를 단일 이미지로 통합
- 런타임 Skill 로딩 방식 추가
- 여러 제공업체용 미디어 Adapter 확장
  - 이미지: OpenAI, Gemini, Volcengine, Alibaba
  - 영상: Volcengine/Seedance, Vidu, Alibaba
- 로컬 파일 처리와 참조 이미지의 필요 시 트랜스코딩 개선

### v1.0.4 (2026-01-27)

- 로컬 저장 방식을 도입해 외부 리소스 링크가 만료되는 문제 방지
- 참조 이미지를 Base64로 임베드해 전송
- 샷 전환 시 상태가 초기화되는 문제 수정
- 장면을 챕터로 이전하는 기능 추가

### v1.0.3 (2026-01-16)

- 데이터베이스 동시 접근 성능 개선
- Docker 크로스 플랫폼에서 host.docker.internal 지원

### v1.0.2 (2026-01-14)

- 영상 생성 API 응답 파싱 문제 수정
- OpenAI Sora 영상 엔드포인트 설정 추가
- 오류 처리와 로그 출력 개선

---

## 📄 라이선스

이 프로젝트는 **[CC BY-NC-SA 4.0](LICENSE)**(저작자표시-비영리-동일조건변경허락 4.0 국제) 라이선스를 따릅니다.

- ✅ 개인 사용, 학습·연구, 비상업 프로젝트에는 자유롭게 사용할 수 있습니다
- ✅ 수정과 재배포를 허용하지만, 저작자를 표시하고 같은 라이선스로 공유해야 합니다
- ❌ **상업적 이용 금지** — 저작자의 서면 허가 없이 이 프로젝트의 전체 또는 일부를 어떤 상업적 목적(유료 서비스, 상업적 배포, 재판매 등)으로도 사용할 수 없습니다

라이선스 전문은 [LICENSE](LICENSE)를 참고하세요.

---

## 🤝 기여 가이드

Issue와 Pull Request는 언제든 환영합니다!

1. 이 프로젝트를 Fork합니다
2. 기능 브랜치를 만듭니다 (`git checkout -b feature/AmazingFeature`)
3. 변경 사항을 커밋합니다 (`git commit -m 'Add some AmazingFeature'`)
4. 브랜치에 푸시합니다 (`git push origin feature/AmazingFeature`)
5. Pull Request를 엽니다

자주 쓰는 검사 명령:

```bash
cd backend && npm run typecheck
cd ../frontend && npm run generate  # index.html을 생성함. npm run build로는 생성되지 않음
```

---

## 💬 WeChat 그룹

QR 코드를 스캔하고 WeChat 그룹에서 함께 이야기하세요.

<div align="center">
  <img src="docs/images/wx-group.png" width="200" alt="WeChat 그룹 QR 코드" />
</div>

---

> _"AI의 도움으로, 더 창의적인 일을"_

## 🔗 관련 링크

이 프로젝트는 [LINUX DO](https://linux.do/) 커뮤니티의 링크 인증을 받았습니다.

- [LINUX DO](https://linux.do/) — 진정한 오픈소스 정신으로 함께 만들고 나누는 기술 커뮤니티

---
