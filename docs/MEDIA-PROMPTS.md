# Media prompts — พีเอ็นขนย้าย

วางไฟล์ที่ `public/media/<id>.webp` (16:9, กว้าง ~1600px, คุณภาพ ~80) แล้ว build ใหม่
มีไฟล์ = แสดงภาพ / ไม่มีไฟล์ = ใช้พื้นสีและลวดลายเดิม (เช็กตอน build ผ่าน `lib/media.ts`)
รายชื่อ id ทั้งหมดอยู่ใน type `MediaId` ที่ `types/index.ts`

| id | ใช้ที่ไหน | prompt (16:9) |
|---|---|---|
| hero-truck-loading | Hero พื้นหลัง (ทับด้วยสี navy โปร่ง 35%) | Professional photograph, early morning in a Bangkok residential street, two movers seen from behind lifting a sofa wrapped in grey moving blankets into the open back of a white six-wheel box truck, soft golden light, shallow depth of field, realistic, 16:9, no logos, no text, no brand names |
| service-home | การ์ดบริการ ขนย้ายบ้าน/คอนโด | Professional photograph of a modern Bangkok condominium hallway, a furniture dolly carrying stacked brown cardboard boxes and a blanket-wrapped armchair near a service elevator, movers' hands and arms only, clean bright light, 16:9, no logos, no text, no brand names |
| service-office | การ์ดบริการ ขนย้ายสำนักงาน | Professional photograph of an office at night during relocation, rows of desks with monitors wrapped in bubble wrap, numbered colour stickers on plastic crates, a mover seen from behind pushing a trolley, cool fluorescent light, 16:9, no logos, no text, no brand names |
| service-truck | การ์ดบริการ เหมารถข้ามจังหวัด | Professional photograph of a white ten-wheel box truck driving on a Thai highway through green countryside at sunrise, motion blur on the road, wide angle, realistic, 16:9, no logos, no text, no brand names |
| service-special | การ์ดบริการ ของชิ้นใหญ่/ของพิเศษ | Professional photograph of an upright piano wrapped in thick moving blankets, secured with orange ratchet straps on a heavy-duty piano dolly, gloved hands adjusting the strap, warm indoor light, 16:9, no logos, no text, no brand names |
| service-assembly | การ์ดบริการ ถอด-ประกอบเฟอร์นิเจอร์ | Close-up professional photograph of hands using a cordless screwdriver to assemble a wooden wardrobe, small labelled zip bags of screws on the floor, bright apartment, shallow depth of field, 16:9, no logos, no text, no brand names |
| service-packing | การ์ดบริการ แพ็กของ + อุปกรณ์ | Professional photograph of hands wrapping ceramic plates in packing paper beside open double-wall corrugated boxes, a roll of bubble wrap and packing tape on a wooden table, soft daylight, 16:9, no logos, no text, no brand names |
| work-condo-thonglor | ผลงาน: ย้ายคอนโด ทองหล่อ → อ่อนนุช | Professional photograph of a high-rise condominium loading bay in Bangkok, a white six-wheel box truck with its rear door open, blanket-wrapped furniture and boxes being loaded, movers seen from behind, late morning light, 16:9, no logos, no text, no brand names |
| work-office-asoke | ผลงาน: ย้ายสำนักงาน อโศก → พระราม 9 | Professional photograph of a newly arranged open-plan office, desks in neat rows, stacked empty moving crates by the wall, city skyline through windows at dusk, no people, 16:9, no logos, no text, no brand names |
| work-house-nonthaburi | ผลงาน: บ้านเดี่ยว นนทบุรี | Professional photograph of a two-storey Thai suburban house with a front driveway, a white ten-wheel box truck parked outside, movers seen from behind carrying a wrapped mattress, tropical plants, afternoon light, 16:9, no logos, no text, no brand names |
| work-chiangmai | ผลงาน: ย้ายบ้าน บางนา → เชียงใหม่ | Professional photograph of a white six-wheel box truck parked in front of a wooden-accented house in northern Thailand with misty mountains behind, morning light, realistic, 16:9, no logos, no text, no brand names |
| fleet-warehouse | พื้นที่บริการ: โกดังบางพลี (ทับด้วยไล่สี navy ด้านล่าง) | Professional photograph of a clean logistics yard and warehouse on the outskirts of Bangkok, several white box trucks of different sizes (pickup, six-wheel, ten-wheel) parked in a neat row, pallets of folded moving boxes, blue hour light, 16:9, no logos, no text, no brand names |

กติกา: ห้ามเห็นหน้าคนชัดเป็นจุดเด่น ห้ามมีเด็ก ใช้มุมจากด้านหลัง/มือ/รถ/กล่อง และตรวจว่าไม่มีโลโก้หรือตัวอักษรบนตัวรถ
