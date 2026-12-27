export const ui = {
  ko: {
    guides:'용도별 구매 가이드', compare:'규격과 도안', plan:'견적 요청 전 확인 사항',
    example:'문의 예시', faq:'자주 묻는 질문', choose:'모양 선택', select:'제품 선택 및 견적 문의',
    stock:'기존 문양 선택', artwork:'사용 권한이 있는 도안의 특징과 인쇄할 위치를 적어 주세요. 제작 가능 여부와 발송 일정은 도안을 검토한 뒤 안내합니다.',
    terms:'기본 사양', details:'상품 상세 보기',
  },
  ja: {
    guides:'用途別の仕入れガイド', compare:'サイズと柄', plan:'見積もり前の確認事項',
    example:'お問い合わせ例', faq:'よくあるご質問', choose:'形を選ぶ', select:'仕様を選んで見積もりを依頼する',
    stock:'見本から選ぶ', artwork:'使用許諾のある図案の特徴と、印刷したい位置をご記入ください。製作の可否と発送時期は図案の確認後にご案内します。',
    terms:'規格品のご注文', details:'商品詳細を見る',
  },
  en: {
    guides:'Lantern buying guides', compare:'Sizes and designs', plan:'Before you request a quote',
    example:'Example inquiry', faq:'Common questions', choose:'Choose a shape', select:'Choose specifications and request a quote',
    stock:'Choose a catalogue design', artwork:'Describe the crest you have permission to use and where you want it printed. We’ll confirm feasibility and dispatch timing after reviewing the artwork.',
    terms:'Standard designs', details:'View product',
  },
}

export const copy = {
  temple: {
    ko: {
      title:'부처님오신날 사찰 연등 대량 주문 가이드',
      description:'부처님오신날을 맞아 경내에 걸 연등을 준비하시나요? 지름 20~40cm의 원형 PVC 연등을 비교하고 색상별 수량과 설치일에 맞춰 견적을 요청할 수 있습니다.',
      caption:'오색 연등의 문구와 그림 예시', field:'설치 예정일과 색상별 수량',
      steps:[
        ['설치 날짜부터 정하세요','법회 날짜와 연등을 다는 날이 다르면 설치일을 기준으로 준비하세요. 수량을 세고 상태를 확인할 시간을 감안해 희망 도착일을 적어 주세요.'],
        ['구역별로 나눠 세세요','일주문에서 법당까지 이어지는 길과 마당을 나눠 줄 수와 한 줄에 달 개수를 세어 보세요. 지름을 고를 때는 등 사이 간격과 아래쪽 여유도 확인하세요.'],
        ['문구가 보이는 방향을 표시하세요','사찰명이나 봉축 문구가 참배객을 향해야 한다면 어느 방향에서 보이는지 알려 주세요. 문구는 띄어쓰기까지 확인한 원문으로 보내 주세요.'],
      ],
      example:'법당 앞마당에 지름 30cm 연등을 4줄로, 한 줄에 20개씩 달 예정입니다. 다섯 가지 색상으로 각 16개씩, 총 80개가 필요합니다. 조명 부속품을 포함해 견적을 부탁드립니다.',
      faq:[
        ['색상을 섞어서 주문할 수 있나요?','5색 혼합을 선택하고 분홍색, 노란색, 초록색, 파란색, 빨간색의 수량을 각각 적어 주세요. 요청하신 비율로 준비할 수 있는지 확인해 드립니다.'],
        ['설치일까지 받을 수 있나요?','발송 후 운송 기간이 추가됩니다. 설치일과 배송지 우편번호를 함께 알려 주시면 일정을 확인해 드립니다. 201개 이상은 발송일을 별도로 협의합니다.'],
      ],
    },
    ja: {
      title:'韓国の仏誕祭に向けた寺院用提灯の一括手配',
      description:'韓国の仏誕祭で境内に飾るPVC製の丸提灯。直径20〜40cmの5サイズから選び、設置日と色別の数量を添えて見積もりを依頼できます。',
      caption:'五色の提灯に入る文字と絵柄の例', field:'設置予定日と色別の数量',
      steps:[
        ['飾り付けの日から逆算する','法要に先立って飾り付ける場合は、設置日を基準にします。到着後に数量と状態を確認できるよう、余裕を持って到着希望日を決めてください。'],
        ['参道と境内を分けて数える','場所ごとに列の数と一列に掛ける個数を書き出します。提灯の直径を決める前に、吊り位置の間隔と下の空間も測っておきます。'],
        ['文字の向きを決める','寺院名や祝賀の言葉を入れたい場合は、参拝者がどちらから見るかをお知らせください。ハングルの原稿は分かち書きも含めてご確認ください。'],
      ],
      example:'本堂前に直径30cmを1列20個、4列で計80個。5色を各16個ずつ希望します。照明器具込みでお見積もりください。',
      faq:[
        ['色を混ぜて注文できますか？','5色ミックスを選び、ピンク・黄・緑・青・赤の希望数をご記入ください。ご希望の内訳で手配できるか確認します。'],
        ['設置日に間に合いますか？','発送から到着までは別途日数がかかります。設置日と郵便番号を添えてご相談ください。201個以上の発送日は個別に確認します。'],
      ],
    },
    en: {
      title:'Ordering Korean Buddha’s Birthday lanterns for a temple',
      description:'Plan a temple display with round PVC lanterns in five diameters from 20 to 40 cm. Request a quote by colour, installation date and destination.',
      caption:'Five colours with sample Korean lettering and illustrations', field:'Installation date and quantities by colour',
      steps:[
        ['Work back from hanging day','A temple may hang lanterns well before the ceremony. Choose an arrival date that leaves time to unpack, count and inspect each shipment.'],
        ['Count each area separately','For the approach and the courtyard, multiply the number of rows by the lanterns per row. Check the spacing between hooks and the clearance below before choosing a diameter.'],
        ['Check which side faces visitors','For a temple name or dedication, describe the direction visitors approach from. Supply the exact Korean wording, including spaces, for review.'],
      ],
      example:'We need four rows of 20 lanterns for the courtyard, 30 cm across. Please quote for 80 lanterns, 16 in each of the five colours, with lighting accessories.',
      faq:[
        ['Can we specify a colour mix?','Choose the five-colour mix and list the quantities in pink, yellow, green, blue and red. We’ll check availability for that split.'],
        ['Can you deliver before installation?','Allow for transit after dispatch. Include your hanging date and postal code so we can check the schedule. For over 200 pieces we confirm dispatch individually.'],
      ],
    },
  },
  izakaya: {
    ja: {
      title:'居酒屋向けレトロ提灯の卸売・まとめ買い',
      description:'店先に映える高さ50cmの長提灯と、カウンターに並べやすい高さ25cmの丸提灯。PVC製のレトロ提灯を形と柄で選び、10個から見積もりを依頼できます。',
      caption:'店内のカウンターに並べた提灯のイメージ。販売柄は下の見本をご覧ください。', field:'設置場所と柄ごとの個数',
      steps:[
        ['店先には縦書きの長提灯','通りから入口に向かって歩いたときに、のれんや看板で文字が隠れないか確認します。縦に料理名を見せたいときは高さ50cmの長提灯が候補です。'],
        ['窓際には背の低い丸提灯','窓枠や棚との間に収めるなら、高さ25cmの丸提灯を比較してみてください。どちらも直径は25cm。横に並べる際の幅は同じです。'],
        ['店舗ごとに柄番号を控える','長提灯はJPV、丸提灯はJPRで始まる番号です。複数店舗で使う場合は、店舗名、柄番号、数量、納品先をひと組にしてお知らせください。'],
      ],
      example:'入口用に長提灯のJPV-002を12個、カウンター用に丸提灯のJPR-001を12個希望します。同じ住所にまとめて届ける場合の送料もお知らせください。',
      faq:[
        ['吊り具を含めた高さは何cmですか？','表示寸法は本体の目安です。吊り元から下端までの寸法に制約がある場合は、使える高さと照明器具の有無をお知らせください。'],
        ['長提灯と丸提灯を一緒に見積もれますか？','一方の形と数量を選び、もう一方の柄番号と数量を備考欄にご記入ください。柄ごとの最低数量と同梱の可否を確認します。'],
      ],
    },
    ko: {
      title:'이자카야 인테리어용 일본 레트로 등 도매 안내',
      description:'매장 입구에 걸기 좋은 높이 50cm의 세로형 등과 카운터에 어울리는 높이 25cm의 원형 등을 비교하세요. PVC 소재로 10개부터 견적을 요청할 수 있습니다.',
      caption:'카운터에 등을 배치한 예시입니다. 주문할 수 있는 도안은 아래에서 확인하세요.', field:'설치 위치와 도안별 수량',
      steps:[
        ['입구에서 보이는 글자','거리에서 입구로 걸어올 때 간판이나 가게 앞 가림막에 글자가 가리지 않는지 확인하세요. 메뉴 이름을 세로로 길게 넣으려면 높이 50cm의 세로형을 살펴보세요.'],
        ['창가와 카운터의 여유 공간','창틀이나 선반 아래 공간이 좁다면 높이 25cm의 원형을 고려해 보세요. 두 제품 모두 지름이 25cm라 나란히 걸 때 차지하는 폭은 같습니다.'],
        ['매장별 도안 번호','세로형은 JPV, 원형은 JPR로 시작합니다. 여러 지점에 설치한다면 지점명과 도안 번호, 수량, 배송지를 지점별로 정리해 주세요.'],
      ],
      example:'입구용 세로형 JPV-002 12개와 카운터용 원형 JPR-001 12개를 주문하고 싶습니다. 한 곳으로 받을 때 배송비도 알려 주세요.',
      faq:[
        ['고리까지 포함하면 높이가 얼마나 되나요?','표시된 크기는 등 본체 기준입니다. 설치할 수 있는 높이와 조명 부속품이 필요한지 알려 주시면 전체 길이를 확인해 드립니다.'],
        ['두 가지 모양을 한 번에 문의할 수 있나요?','한 가지를 선택한 뒤 나머지 도안 번호와 수량을 요청 사항에 적어 주세요. 도안별 최소 주문 수량과 합배송 가능 여부를 확인해 드립니다.'],
      ],
    },
    en: {
      title:'Wholesale vintage-style lanterns for izakaya restaurants',
      description:'Compare 50 cm tall oval lanterns for entrances with 25 cm round lanterns for counters. Browse Japanese prints on PVC bodies and request a quote from 10 pieces.',
      caption:'Illustrative counter layout. See the design selector for available references.', field:'Placement and quantities by design',
      steps:[
        ['Read the entrance from the street','Walk towards the door and check whether the curtain or sign hides the lettering. The 50 cm tall oval shape gives vertical menu text more room.'],
        ['Measure below the window frame','A 25 cm high round body leaves more room below a shelf. Both shapes are 25 cm wide, so switching to round saves height but does not shorten a row.'],
        ['Group designs by location','Oval codes start with JPV and round codes with JPR. For multiple restaurants, list the branch, design code, quantity and delivery address together.'],
      ],
      example:'Please quote 12 oval JPV-002 lanterns for the entrance and 12 round JPR-001 lanterns for the counter. What would freight cost to a single address?',
      faq:[
        ['How much height should we allow for fittings?','Dimensions describe the body. Tell us the available drop from the fixing point and whether you need lighting so we can check the overall height.'],
        ['Can we request both shapes together?','Select one shape and quantity, then add the other design code and quantity in the notes. We’ll check minimums per design and whether they can ship together.'],
      ],
    },
  },
  crest: {
    ja: {
      title:'家紋入り提灯の別注相談',
      description:'店舗や旅館の玄関に掛ける直径25cm、高さ50cmの長提灯。家紋柄の見本50点から選ぶ場合と、お手持ちの図案でオーダーメイドする場合の見積もり方法をご案内します。',
      caption:'家紋柄の見本 JPC-001', field:'紋の特徴・印刷位置・向き',
      steps:[
        ['紋の細部を照らし合わせる','同じ花をあしらった紋でも、外側の丸の有無や花弁の数で印象が変わります。見本とお手元の図案を比べ、異なる箇所をお書き添えください。'],
        ['正面を決める','玄関の左右に一対で掛ける場合は、両方とも通りに向けるのか、入口側を向けるのかを決めます。裏面にも印刷したい場合はあわせてご相談ください。'],
        ['持ち込みは図案の説明から','使用許諾のある原稿をご用意ください。まずは紋の形、色数、希望の印刷幅をお知らせください。原稿の受け渡し方法はメールでご案内します。'],
      ],
      example:'旅館の玄関用に長提灯を10個希望します。持ち込みの家紋は丸で囲んだ花柄で、正面中央に紺一色で入れたいです。細い線が再現できるか確認をお願いします。',
      faq:[
        ['見本にない家紋でも相談できますか？','「家紋の持ち込み」を選ぶと、柄番号なしでご相談いただけます。線の太さや余白を確認してから、製作の可否、費用、発送時期をご案内します。'],
        ['家紋の下に屋号も入れられますか？','屋号の正確な表記と縦書き・横書きのご希望をお知らせください。紋との間隔や印刷範囲を確認します。'],
      ],
    },
    ko: {
      title:'일본 전통 문양 등 맞춤 제작 상담',
      description:'매장이나 료칸 입구에 거는 지름 25cm, 높이 50cm의 세로형 등입니다. 일본 가문 문양 50종 중에서 고르거나 보유한 도안으로 제작이 가능한지 문의하세요.',
      caption:'일본 가문 문양 예시 JPC-001', field:'문양의 특징과 인쇄 위치, 방향',
      steps:[
        ['문양의 세부 요소','같은 꽃무늬라도 바깥 원이 있는지, 꽃잎이 몇 장인지에 따라 문양이 달라집니다. 보유한 도안과 견본이 다르다면 차이를 알려 주세요.'],
        ['문양이 보이는 방향','현관 양쪽에 한 쌍을 걸 경우 두 문양을 모두 길 쪽으로 향하게 할지, 출입구 쪽으로 향하게 할지 정하세요. 뒷면에도 인쇄가 필요하다면 함께 적어 주세요.'],
        ['직접 준비한 도안','사용 권한이 있는 원본을 준비해 주세요. 문양의 형태와 색상 수, 원하는 인쇄 폭을 먼저 알려 주시면 원본을 보내는 방법을 이메일로 안내합니다.'],
      ],
      example:'료칸 현관용으로 세로형 등 10개가 필요합니다. 원 안에 꽃이 있는 도안을 앞면 중앙에 남색 한 가지로 인쇄하려고 합니다. 가는 선까지 표현할 수 있는지 궁금합니다.',
      faq:[
        ['견본에 없는 문양도 문의할 수 있나요?','보유 도안으로 제작 상담을 선택하면 도안 번호 없이 문의할 수 있습니다. 선 굵기와 여백을 검토한 뒤 제작 가능 여부와 비용, 발송 일정을 안내합니다.'],
        ['문양 아래에 상호를 넣을 수 있나요?','정확한 상호와 가로쓰기 또는 세로쓰기 중 원하는 방향을 알려 주세요. 문양과의 간격과 인쇄 가능 범위를 확인합니다.'],
      ],
    },
    en: {
      title:'Custom Japanese kamon lanterns for inns and shops',
      description:'Compare 50 crest designs for a 25 × 50 cm oval lantern or request a review of your own Japanese family crest. Specify print position, colour and orientation.',
      caption:'Catalogue crest JPC-001', field:'Crest details, print position and orientation',
      steps:[
        ['Compare the fine details','Two floral crests may differ only in the number of petals or the ring around the flower. Compare your original with the reference and describe any differences.'],
        ['Decide which way the crest faces','For a pair flanking a doorway, should both face the street or turn towards the entrance? Tell us if you also want a print on the reverse.'],
        ['Describe your own artwork','Prepare an original you have permission to reproduce. Tell us the motif, number of colours and preferred print width. We’ll follow up by email about transferring the artwork.'],
      ],
      example:'We need ten oval lanterns for an inn. Our crest is a flower inside a ring, centred on the front in navy. Can the fine lines be reproduced?',
      faq:[
        ['What if our crest is missing from the catalogue?','Choose the own-crest option to inquire without a design code. We’ll check line thickness and spacing before confirming feasibility, cost and dispatch.'],
        ['Can we add a shop name below the crest?','Include the exact spelling and whether the lettering should run vertically or horizontally. We’ll check spacing and printable area.'],
      ],
    },
  },
}
