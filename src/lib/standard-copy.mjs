export const langs = ['en','ja','ko']
export const standardPath = (lang,slug='') => (lang==='en'?'':'/'+lang)+'/products/lanterns/standard'+(slug?'/'+slug:'')
export const alternatives = slug => Object.fromEntries(langs.map(l=>[l,standardPath(l,slug)]))
const content = {
  LPB: [
    ["Korean Buddha’s Birthday lotus lanterns", "Plan a temple courtyard or festival display with round PVC lanterns in five diameters. Choose one colour or a five-colour mix. Include the colour split, inscription and event date in your request."],
    ['韓国の仏誕祭用・蓮の花柄の提灯','韓国の寺院や仏誕祭の飾り付けに。PVC製の丸提灯は直径20〜40cmの5サイズです。単色または5色ミックスを選び、色ごとの数量や名入れのご希望、行事の日程をお知らせください。'],
    ['부처님오신날 사찰용 PVC 연등','사찰 경내와 행사장에 걸 수 있는 지름 20~40cm의 원형 연등입니다. 한 가지 색상이나 5색 혼합을 선택하세요. 색상별 수량과 인쇄할 문구, 행사 날짜를 함께 남겨 주시면 준비 일정을 확인해 드립니다.'],
  ],
  LPV: [
    ['Japanese vintage-style lanterns for izakaya','Choose from 52 design references for a tall PVC lantern. For a row outside an izakaya, compare the lettering from the approach to the entrance. Confirm the intended wording and mounting position.'],
    ['居酒屋向けレトロ柄の長提灯','直径25cm、高さ50cmのPVC製長提灯です。居酒屋の軒先や店内に合わせて、52点の見本からお選びください。通りから見せたい文字の向きや設置場所もご記入ください。'],
    ['이자카야용 일본 복고풍 세로형 등','지름 25cm, 높이 50cm의 PVC 등입니다. 52개 도안 예시에서 매장 분위기에 맞는 번호를 고르세요. 입구에서 보일 글자의 방향과 설치 장소를 알려 주세요.'],
  ],
  LPC: [
    ['Japanese crest lanterns for restaurants','Compare 50 crest references on a 25 × 50 cm oval PVC lantern. Check how the emblem will face guests. If you want to use your own mark, tell us which artwork you have permission to reproduce.'],
    ['店舗用の家紋柄入り長提灯','家紋柄の見本50点から選べるPVC製の長提灯です。直径25cm、高さ50cm。店頭で紋をどちらに向けるか、設置位置とあわせてお知らせください。持ち込みの図案は使用許諾のあるものに限ります。'],
    ['일본 전통 문장 무늬 장식등','지름 25cm, 높이 50cm의 타원형 PVC 등으로, 문장 무늬 예시 50개를 비교할 수 있습니다. 문양이 보일 방향과 설치 위치를 알려 주세요. 직접 제공하는 도안은 사용 권한이 있어야 합니다.'],
  ],
  LPRV: [
    ['Round Japanese vintage-style lanterns','This round PVC design measures 25 cm across and 25 cm high. Browse 53 pattern references for counters and compact windows. Check the overall drop with fittings before planning a row.'],
    ['レトロ柄の丸提灯・直径25cm','直径、高さともに25cmのPVC製丸提灯です。カウンターや小窓に合わせて53点の見本からお選びください。吊り具を含めた全長はご注文前にお問い合わせください。'],
    ['일본 복고풍 원형 등 25cm','지름과 높이가 각각 25cm인 PVC 원형 등입니다. 카운터나 작은 창가에 어울리는 도안 예시 53개를 살펴보세요. 걸이 부분을 포함한 전체 높이는 별도로 확인해 드립니다.'],
  ],
  LFO: [
    ['Oval fabric lanterns','A collapsible wire frame gives this fabric lantern its elongated profile. Compare six heights for a restaurant entrance or event display. Measure the clearance below the hanging point.'],
    ['布製の長提灯','折りたためるワイヤー枠を使った布製の長提灯です。飲食店の入口や催事の装飾に合わせて、吊り位置から下の空間を測り、6サイズからお選びください。'],
    ['타원형 패브릭 등','접을 수 있는 철사 틀에 천을 씌운 세로형 등입니다. 식당 입구나 행사장에 걸 때는 설치 지점 아래의 여유 공간을 재고 여섯 가지 크기 중에서 선택하세요.'],
  ],
  LFR: [
    ['Round fabric lanterns','Compare five diameters for a fabric lantern display above tables or along a corridor. Tell us the distance between hanging points so we can check the width and overall height.'],
    ['布製の丸提灯','客席の上や通路に並べる布製の丸提灯です。直径は5種類。吊り位置の間隔をお知らせいただければ、横幅と吊り具を含む高さを確認します。'],
    ['원형 패브릭 등','테이블 위나 복도에 나란히 걸기 좋은 원형 패브릭 등입니다. 다섯 가지 지름 중에서 고르고 설치 지점 사이의 간격을 알려 주시면 전체 높이와 폭을 확인해 드립니다.'],
  ],
  LPO: [
    ['Japanese-style oval paper lanterns','A tall paper lantern for inn entrances and restaurant interiors. Use the photo as a placement example. Send your preferred lettering and ask us to check the printable area for the selected size.'],
    ['飲食店・旅館向けの長型紙提灯','旅館の玄関や飲食店の店内に使う縦長の紙提灯です。写真は配置の一例です。名入れをご希望の場合は文字をお知らせください。サイズに応じて印刷範囲を確認します。'],
    ['일식당용 타원형 종이등','숙소 입구나 식당 실내에 어울리는 긴 종이등입니다. 사진은 배치 예시입니다. 원하는 문구를 보내 주시면 선택한 크기에 맞춰 인쇄 가능 범위를 확인해 드립니다.'],
  ],
  LPR: [
    ['Round paper lanterns for events','Plan a cluster of round paper lanterns for a reception or seasonal display. Choose a diameter for each position and list the quantities you need by size in your notes.'],
    ['催事用の丸型紙提灯','披露宴や季節の飾り付けに使える丸型の紙提灯です。大小を組み合わせる場合は、設置場所ごとに直径と必要な個数をお知らせください。'],
    ['행사용 원형 종이등','피로연이나 계절 행사에서 여러 크기를 함께 배치할 수 있는 종이등입니다. 설치 장소별로 원하는 지름과 수량을 요청 사항에 적어 주세요.'],
  ],
  LVO: [
    ['Oval PVC lanterns','Choose an elongated PVC body for an event entrance or sheltered display. Tell us about exposure to rain and wind so we can check material and installation requirements for the site.'],
    ['PVC製の長提灯','イベントの入口や屋根のある場所での装飾に。縦長のPVC製提灯です。屋外での使用をお考えの場合は、雨風の当たり方や設置条件をお知らせください。'],
    ['타원형 PVC 등','행사장 입구나 차양 아래에 배치하는 세로형 PVC 등입니다. 실외에 설치할 경우 비와 바람에 노출되는 정도를 알려 주시면 사용 조건을 확인해 드립니다.'],
  ],
  LVR: [
    ['Round PVC lanterns','Compare five diameters for a round PVC display. If you need several colours or a printed design, include a breakdown by colour and the image placement you have in mind.'],
    ['PVC製の丸提灯','直径20〜40cmの丸提灯です。複数の色や印刷をご希望の場合は、色別の個数と図柄の位置をご記入ください。対応の可否を確認します。'],
    ['원형 PVC 등','지름 20~40cm의 원형 PVC 등입니다. 여러 색상이나 인쇄가 필요하면 색상별 수량과 도안 위치를 알려 주세요. 제작 가능 여부를 확인해 드립니다.'],
  ],
}
export const productCopy=(code,lang)=>content[code][langs.indexOf(lang)]
const rows={
 title:['Standard lanterns from 10 pieces','10個から注文できる規格提灯','10개부터 주문 가능한 규격 등'],
 intro:['Compare Korean lotus lanterns, Japanese crest and vintage patterns, and round or oval bodies in paper, fabric and PVC. Choose a size and request a quote.','韓国の仏誕祭用提灯、家紋柄やレトロ柄の提灯、紙・布・PVC製の丸提灯と長提灯を掲載。サイズや柄を選んでお見積もりをご依頼いただけます。','부처님오신날 연등부터 일본 전통 문양과 복고풍 등, 종이·패브릭·PVC 소재의 원형 및 타원형 등까지 비교하고 견적을 요청하세요.'],
 terms:['10–200 pieces · Dispatch in 20–25 days. Above 200, contact us for timing.','10〜200個は発送まで20〜25日が目安です。201個以上はお問い合わせください。','10~200개는 발송까지 약 20~25일이 걸립니다. 201개 이상은 별도로 문의해 주세요.'],
 stock:['Stock and freight are confirmed by email. Transit time is additional.','在庫と送料はメールでご案内します。配送日数は別途かかります。','재고와 배송비는 이메일로 안내합니다. 운송 기간은 별도입니다.'],
 guide:['Restaurant lantern buying guide','店舗用提灯の選び方','매장용 등 구매 가이드'],
 other:['LN designs · 200 pieces minimum','LNシリーズ・200個から','LN 시리즈 · 200개부터'],
 related:['Compare other styles','ほかの提灯と比較する','다른 제품과 비교하기'],
 dimensions:['Available dimensions','サイズ一覧','규격표'],
 size:['Size','サイズ','크기'],material:['Material','素材','소재'],units:['Units per carton','外箱入数','한 상자당 수량'],
 pattern:['Design reference','柄番号','도안 번호'],search:['Search by code','番号で検索','번호 검색'],
 pick:['Select a matching design or clear your search.','検索結果から柄を選ぶか、検索欄を空にしてください。','검색 결과에서 도안을 선택하거나 검색어를 지워 주세요.'],
 none:['No match. Clear your search to see all designs.','該当なし。検索欄を空にすると全件表示されます。','일치하는 번호가 없습니다. 검색어를 지우면 전체 도안이 표시됩니다.'],
 ref:['Some photos show several options. Specify the exact motif in the notes. Artwork and lettering require confirmation.','複数の柄が写っている場合は、写真内の位置を備考欄にご記入ください。柄と文字は個別に確認します。','한 사진에 여러 무늬가 있다면 원하는 위치를 요청 사항에 적어 주세요. 도안과 문구는 별도로 확인합니다.'],
 zoom:['View full image','画像を拡大','사진 크게 보기'],color:['Colour','色','색상'],
 mix:['Photo shows all five colours. Specify your preferred split in the notes.','写真は5色の見本です。希望の内訳は備考欄にご記入ください。','사진은 다섯 가지 색상 예시입니다. 색상별 희망 수량은 요청 사항에 적어 주세요.'],
 request:['Request a quote','見積もりを依頼する','견적 요청하기'],quantity:['Quantity (min. 10)','数量（10個から）','수량 (최소 10개)'],
 belowMinimum:['Enter a whole number of at least 10.','10以上の整数を入力してください。','10 이상의 정수를 입력해 주세요.'],
 standard:['Estimated dispatch in 20–25 days, plus transit time.','発送まで20〜25日が目安です。配送日数は含みません。','발송까지 약 20~25일이 걸리며 운송 기간은 별도입니다.'],
 contact:['For over 200 pieces, ask us for a dispatch date.','201個以上の発送時期はお問い合わせください。','201개 이상은 발송 일정을 별도로 문의해 주세요.'],
 name:['Name','お名前','이름'],email:['Email','メールアドレス','이메일 주소'],country:['Delivery country or region','お届け先の国・地域','배송 국가 또는 지역'],
 zip:['Postal code (optional)','郵便番号（任意）','우편번호 (선택)'],date:['Preferred arrival (optional)','ご希望の到着日（任意）','희망 도착일 (선택)'],
 lighting:['Lighting accessories','照明器具','조명 부속품'],ask:['Please advise','相談したい','상담 필요'],yes:['Include in quote','見積もりに含める','견적에 포함'],no:['Not needed','不要','필요 없음'],
 notes:['Site, artwork, colour split or power requirements (optional)','設置場所、名入れ、色の内訳、電源仕様など（任意）','설치 장소, 인쇄 문구, 색상별 수량, 전원 규격 등 (선택)'],
 sending:['Sending…','送信中…','전송 중…'],sent:['Inquiry received. We’ll reply by email.','お問い合わせを受け付けました。メールでご連絡します。','문의가 접수되었습니다. 이메일로 답변드리겠습니다.'],
 error:['We could not confirm receipt. Check your details and try again.','送信を確認できませんでした。入力内容をご確認のうえ、もう一度お試しください。','접수 여부를 확인할 수 없습니다. 입력 내용을 확인하고 다시 시도해 주세요.'],
}
const colors={'5-Color Mix':['Five-colour mix','5色ミックス','5색 혼합'],Pink:['Pink','ピンク','분홍색'],Yellow:['Yellow','黄色','노란색'],Green:['Green','緑','초록색'],Blue:['Blue','青','파란색'],Red:['Red','赤','빨간색'],Beige:['Beige','ベージュ','베이지색']}
export const localize=(lang,dict=rows)=>Object.fromEntries(Object.entries(dict).map(([k,v])=>[k,v[langs.indexOf(lang)]]))
export const colorNames=lang=>localize(lang,colors)
export const sizeText=v=>v.size.split('·').pop().trim()
