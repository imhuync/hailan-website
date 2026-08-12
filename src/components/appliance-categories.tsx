"use client";

import Link from "next/link";
import {
  CookingPot, Cube, Drop, Fan, Lightning, Robot, Snowflake,
  SpeakerHigh, Television, ThermometerCold, TShirt, WashingMachine, Wind,
} from "@phosphor-icons/react";

const items = [
  ["may-lanh", "Máy lạnh", Snowflake], ["quat-dieu-hoa", "Quạt điều hòa", Wind], ["tivi", "Tivi", Television],
  ["may-loc-nuoc", "Máy lọc nước", Drop], ["tu-dong-mat", "Tủ đông mát", ThermometerCold], ["quat", "Quạt", Fan],
  ["loa", "Loa", SpeakerHigh], ["may-loc-khong-khi", "Máy lọc không khí", Wind], ["tu-lanh", "Tủ lạnh", Cube],
  ["may-giat", "Máy giặt", WashingMachine], ["gia-dung", "Gia dụng", Lightning], ["may-say-quan-ao", "Máy sấy quần áo", TShirt],
  ["robot-hut-bui", "Robot hút bụi", Robot], ["noi-com-dien", "Nồi cơm điện", CookingPot],
] as const;

export function ApplianceCategories() {
  return <div className="appliance-category-grid">{items.map(([slug, name, Icon], index) =>
    <Link className={`appliance-category appliance-category-${index + 1}`} href={`/danh-muc/${slug}`} key={slug}>
      <span className="appliance-category-label"><small>Danh mục</small><strong>{name}</strong><span>{name}</span></span>
      <Icon weight="thin" aria-hidden="true"/>
    </Link>
  )}</div>;
}
