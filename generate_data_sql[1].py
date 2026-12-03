# Usage: python generate_data_sql.py food_delivery_2000_records.csv   -> creates data.sql
# Run schema.sql first in MySQL, then data.sql.
import csv, sys
q = lambda s: "'" + s.strip().replace("'", "''") + "'"
rows = list(csv.DictReader(open(sys.argv[1], encoding="utf-8-sig")))
cats = sorted({r["Category"].strip() for r in rows})
rests = sorted({r["Restaurant"].strip() for r in rows})
foods = sorted({(r["Food_Item"].strip(), r["Category"].strip()) for r in rows})
cid = {c: i + 1 for i, c in enumerate(cats)}
rid = {r: i + 1 for i, r in enumerate(rests)}
fid = {f[0]: i + 1 for i, f in enumerate(foods)}
out = ["USE food_delivery;"]
out.append("INSERT INTO category (category_id, category_name) VALUES\n" + ",\n".join(f"({cid[c]}, {q(c)})" for c in cats) + ";")
out.append("INSERT INTO restaurant (restaurant_id, restaurant_name) VALUES\n" + ",\n".join(f"({rid[r]}, {q(r)})" for r in rests) + ";")
out.append("INSERT INTO food_item (food_item_id, food_name, category_id) VALUES\n" + ",\n".join(f"({fid[n]}, {q(n)}, {cid[c]})" for n, c in foods) + ";")
vals = [f"({q(r['Order_ID'])}, {q(r['Order_Date'])}, {rid[r['Restaurant'].strip()]}, {fid[r['Food_Item'].strip()]}, {r['Quantity']}, {r['Price']}, {r['Delivery_Time_Min']}, {r['Rating']})" for r in rows]
for i in range(0, len(vals), 200):
    out.append("INSERT INTO orders (order_id, order_date, restaurant_id, food_item_id, quantity, unit_price, delivery_time_min, rating) VALUES\n" + ",\n".join(vals[i:i+200]) + ";")
open("data.sql", "w", encoding="utf-8").write("\n\n".join(out) + "\n")
print("data.sql written:", len(rows), "orders")
