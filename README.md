# U4A AI Agents

U4A AI Agents 앱과 필요한 도구의 공식 배포 저장소입니다.
앱은 모든 도구가 설치되고 U4A Workspace 에 연결되어야 사용할 수 있습니다.

---

## 공식 다운로드 포털

설치 파일(`.exe`)은 아래 포털에서 받아 주세요. 파일마다 SHA-256 값을 확인할 수 있습니다.

- **한국어 포털**: **https://u4aide.github.io/u4a-ai-agents/?lang=ko**
- **English Portal**: **https://u4aide.github.io/u4a-ai-agents/?lang=en**

## 설치 순서

1. **1번 · U4A AI Agents 앱 설치** — 포털의 1번 항목을 받아 설치합니다.
2. **2번 · 도구 설치** — 포털의 2번 항목에 있는 도구를 **모두** 받아 설치합니다. 하나라도 빠지면 앱을 시작할 수 없고, 앱 화면에서 빠진 도구를 알려 줍니다.

설치를 마친 뒤 앱을 열면 아래 준비가 되어 있어야 합니다.

- U4A 워크스페이스가 설치되어 있고 SAP 서버에 로그인되어 있어야 합니다.
- 설정의 에이전트 탭에서 AI 모델 연결(계정 또는 API 키)을 마쳐야 합니다.
- 회사 보안 프로그램이나 방화벽이 AI 모델 서비스와 SAP 서버로 나가는 연결(HTTPS)을 막지 않아야 합니다.

## 최소·권장 사양

앱의 설정 > 시스템 사양 탭에서도 이 PC 의 값과 비교해 볼 수 있습니다.

| 항목 | 최소 | 권장 |
|---|---|---|
| 운영체제 | Windows 10 64비트 | Windows 11 64비트 |
| 프로세서(CPU) | 4코어 이상 (64비트 x64) | 8코어 이상 |
| 메모리(RAM) | 8GB | 16GB 이상 |
| 저장 공간 | 여유 공간 10GB | SSD, 여유 공간 20GB 이상 |
| 화면 해상도 | 1600 × 900 | 1920 × 1080 이상 (또는 모니터 2대) |
| 네트워크 | AI 모델 서버와 SAP 서버에 접속할 수 있는 네트워크 | 끊기지 않는 유선 또는 안정적인 무선 연결 |
| 그래픽카드(GPU) | 필요 없음 | 필요 없음 |

## 폐쇄망에서 설치할 때

인터넷이 되는 PC 에서 담당자가 포털의 필요한 파일을 받아 사내 파일 서버에 올려 두면, 사용자 PC 는 그 파일로 설치할 수 있습니다. 옮긴 뒤에는 포털에 적힌 SHA-256 값과 비교해 파일이 그대로인지 확인해 주세요.

## 링크

- **전체 릴리즈(버전별 이력)**: [Releases](https://github.com/u4aide/u4a-ai-agents/releases)
- **설치 파일 목록(`manifest.json`)**: [manifest.json](https://raw.githubusercontent.com/u4aide/u4a-ai-agents/main/manifest.json)
- **공식 사이트**: [INFOCG 홈페이지](https://infocg.co.kr/) · [U4A 공식 사이트](https://www.u4ainfo.com/ko/index.html)
