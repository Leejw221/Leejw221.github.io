# Leejw221.github.io (로컬 초안)

GitHub Pages에 그대로 올릴 수 있는 정적 영문 학술 포트폴리오 초안입니다. 별도의 빌드 도구(Jekyll, Node 등) 없이 HTML / CSS / JavaScript 파일만으로 동작합니다.

## 1. 로컬에서 미리보기

파일 탐색기에서 [index.html](./index.html)을 더블 클릭하거나, 브라우저 주소창에 아래 경로를 열어 확인합니다.

```text
file:///home/jungwook/workspace/Leejw221.github.io/index.html
```

## 2. 배포 전 확인·수정 체크리스트

현재 초안은 확인된 사실(GitHub 공개 정보, IJPEM 2026 Crossref 메타데이터 등)만 넣었고, 미확인·선택 항목은 자리표시자(placeholder) 또는 주석으로 남겨 두었습니다.

- [x] **프로필 사진**: `assets/profile.jpg` 적용 완료.
- [x] **영문 학과명 및 기간** (서울과기대 공식 웹 표기 기준 반영, 영문 증명서 표기와 대조해 필요 시 조정):
  - 석사: `M.S. in Mechanical Design and Robot Engineering`, `Sep 2025 – Present`
  - 학사: `B.S. in Mechanical System Design Engineering` (`Mechanical Design and Automation Program`), `Mar 2016 – Aug 2025`
- [ ] **이메일 및 외부 링크**:
  - 현재 이메일은 매일 확인하시는 학교 이메일(`ljo5265@seoultech.ac.kr`)로 설정해 두었습니다. 졸업 후에도 유지할 주소로 바꾸려면 수정합니다.
  - 준비되면 `index.html` 상단 링크 영역의 주석을 풀어 `CV (PDF)`(`assets/cv.pdf`), `Google Scholar`, `LinkedIn`을 활성화합니다.
- [ ] **Current Research (자율성장시스템)**:
  - 외부 공개 가능한 선의 영문 설명인지 확인합니다.
  - 시스템 다이어그램(`assets/research-self-improving.png`) 적용 완료. 추후 데모 GIF/MP4로 바꾸려면 `index.html`의 `<video>` 예시 주석을 참고하세요.
- [ ] **Publications (IJPEM 2026)**:
  - 참고: 입력하신 BibTeX는 `pages={1--15}`였으나 Crossref 조회 기준 권/호/쪽(`volume={27}`, `number={9}`, `pages={3587--3601}`, `doi={10.1007/s12541-026-01553-1}`)으로 반영해 두었습니다.
  - 논문 전체 개요 그림(`assets/paper-oa3dvp.png`) 적용 완료.
  - 본인 기여도 한 줄이나 공개 `Code` / `Project Page` 링크를 넣으려면 주석을 해제해 채웁니다.
- [x] **Selected Projects (`#projects`)**:
  - 안내용 자리표시자 섹션과 상단 `Projects` 링크를 HTML 주석으로 숨겨 두었습니다. 공개할 프로젝트 1~2개가 준비되면 주석을 풀어 채우세요.
- [x] **Technical Skills → Research Areas**:
  - 미완성 자리표시자 항목(`Software & ML`, `Robotics & Sim`)을 지우고 연구 분야(`Research Areas`)만 깔끔하게 남겨 두었습니다.

## 3. 추후 GitHub Pages 배포 절차

로컬 초안 검토가 끝난 뒤, 직접 원격 배포를 진행할 때 아래 순서를 따르면 됩니다.

1. GitHub에서 공개(Public) 저장소 `Leejw221/Leejw221.github.io`를 생성합니다.
2. 이 폴더에서 Git 저장소를 초기화하고 커밋·푸시합니다.
   ```bash
   cd /home/jungwook/workspace/Leejw221.github.io
   git init -b main
   git add .
   git commit -m "Initial portfolio site"
   git remote add origin https://github.com/Leejw221/Leejw221.github.io.git
   git push -u origin main
   ```
3. GitHub 저장소 **Settings → Pages**에서 `Deploy from a branch` (`main` / `/ (root)`)가 선택되어 있는지 확인합니다.
4. 몇 분 뒤 `https://leejw221.github.io`에서 사이트가 열리는지 확인하고, 원하시면 GitHub 프로필(`Website` 칸 및 `Leejw221/Leejw221` README)에 주소를 연결합니다.
