![Hazelhaul · Woodland Workers](docs/media/hazelhaul.png)

# Godot 4 일꾼과 자원 채집 예제

[English](README.md) · [한국어 가이드](https://junyoungkr.github.io/hazelhaul-godot/ko/) · [웹 데모 실행](https://junyoungkr.github.io/hazelhaul-godot/play/) · [무료 파일 받기](https://junyoungkr.itch.io/hazelhaul-woodland-workers#demo) · [첫 운반 코드](examples/first_delivery.gd) · [신호와 작업 연결](docs/integration.md)

**Hazelhaul · Woodland Workers**는 탑다운 마을 건설 게임에 쓸 수 있는 픽셀 아트와 Godot 4용 채집 시스템입니다. 여우 로완이 나무를 베어 짐을 들면 운반량이 늘고, 창고에 짐을 내려놓는 순간에 재고가 늘어납니다.

![정식판 실행 화면에서 여우와 라쿤이 물레방아 옆 창고로 자원을 나릅니다.](docs/media/woodland-workers.gif)

## 첫 운반 실행하기

1. [itch.io의 Download demo](https://junyoungkr.itch.io/hazelhaul-woodland-workers#demo)에서 **First Haul**을 내려받아 새 폴더에 풉니다.
2. Godot 4 프로젝트 관리자에서 `First-Haul/Godot/project.godot`을 가져오고 F5로 실행합니다. 화면 하단 동작을 누르면 방향별 애니메이션을 볼 수 있습니다.
3. 빈 프로젝트에 적용할 때는 체험판의 `Godot/addons/hazelhaul`을 `res://addons/hazelhaul`로 복사합니다. 새 2D 장면의 Node2D 루트에 [첫 운반 스크립트](examples/first_delivery.gd)를 붙인 뒤 저장하고 F6을 누르세요. 이 짧은 예제에서는 창고가 보이지 않는 좌표입니다.

```text
Carrying 2 wood | Stored 0
Delivered 2 wood | Stored 2
```

첫 줄은 벌목 직후입니다. 운반 중인 통나무는 두 개지만 아직 창고 재고는 없습니다. 두 번째 줄은 하역 직후입니다. `depot.delivered`가 알리는 합계에는 이번 짐이 이미 들어가므로 다시 입고하면 중복됩니다.

## 무료 데모와 정식판

| 구성 | First Haul | Woodland Workers |
| --- | --- | --- |
| 캐릭터 | 여우, 5개 동작 | 여우와 라쿤, 각각 11개 동작 |
| 그래픽 | 8방향 PNG 시트 5장 | 8방향 PNG 시트 22장, Aseprite 편집 파일 2개 |
| 작업 | 목재 채집과 운반 | 목재·돌·열매, 공동 작업, 물레방아 건설과 수리 |
| 이동 | 직선 이동 | 고정 장애물 우회 옵션 |
| 추가 도구 | 무음 예제 | 효과음 9개, 의상 색상 도구, 소품 40개 |

두 버전의 [다운로드와 상품 정보](https://junyoungkr.itch.io/hazelhaul-woodland-workers)는 itch.io에서 확인하세요. 이 저장소에는 무료 웹 실행판, 연동 문서와 [기술 정보](https://junyoungkr.github.io/hazelhaul-godot/reference.json), 예제 스크립트가 있습니다. 스크립트를 실행하려면 다운로드에 포함된 애드온이 필요합니다.

## 지원 범위와 이용 조건

- v1.0.0은 macOS의 Godot 4.4.1, 4.5.2, 4.6.3, 4.7.2, 4.8에서 확인했습니다. 위 첫 운반 코드는 4.4.1과 4.8에서 양쪽 버전으로 검사했습니다.
- 저장, 네트워크, 이동 장애물 회피, 지형 자동 타일은 포함하지 않습니다. 물레방아는 건설과 수리 예제입니다.
- [이용 조건](PACK-LICENSE.txt)에 따라 두 버전 모두 자신의 상업 게임에 수정해 사용할 수 있습니다. 재사용할 수 있는 소스와 에셋은 비공개로 관리하세요.
- 오류를 제보할 때는 엔진 버전, 운영체제, 사용한 버전과 재현 순서만 [이슈](https://github.com/JunYoungKr/hazelhaul-godot/issues)에 적어 주세요. 원본 에셋과 개인 정보는 올리지 마세요.

JunYoungKr가 AI의 도움을 받아 그래픽·음향 생성 코드, 게임 로직, 도구, 테스트와 안내문을 제작했습니다.
