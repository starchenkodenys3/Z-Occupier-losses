import {View, StyleSheet } from 'react-native';
import StatsOnDateItem from './StatsOnDateItem';

const statsJSON = {
  "message": "The data were fetched successfully.",
  "data": {
    "date": "2022-04-14",
    "day": 50,
    "resource": "https://www.facebook.com/MinistryofDefence.UA/posts/295952562717203",
    "war_status": {
      "code": 1,
      "alias": "in_progress"
    },
    "stats": {
      "personnel_units": 19900,
      "tanks": 753,
      "armoured_fighting_vehicles": 1968,
      "artillery_systems": 366,
      "mlrs": 122,
      "aa_warfare_systems": 64,
      "planes": 160,
      "helicopters": 144,
      "vehicles_fuel_tanks": 1437,
      "warships_cutters": 7,
      "cruise_missiles": 0,
      "uav_systems": 134,
      "special_military_equip": 25,
      "atgm_srbm_systems": 4,
      "submarines": 0
    },
    "increase": {
      "personnel_units": 100,
      "tanks": 14,
      "armoured_fighting_vehicles": 4,
      "artillery_systems": 8,
      "mlrs": 7,
      "aa_warfare_systems": 0,
      "planes": 2,
      "helicopters": 1,
      "vehicles_fuel_tanks": 8,
      "warships_cutters": 0,
      "cruise_missiles": 0,
      "uav_systems": 2,
      "special_military_equip": 0,
      "atgm_srbm_systems": 0,
      "submarines": 0
    }
  }
}

const termsJSON = {
  "message": "The data were fetched successfully.",
  "data": {
    "personnel_units": {
      "title": "Personnel units",
      "icon": "https://russianwarship.rip/images/icons/icon-people.svg"
    },
    "tanks": {
      "title": "Tanks",
      "icon": "https://russianwarship.rip/images/icons/icon-tank.svg"
    },
    "armoured_fighting_vehicles": {
      "title": "Armoured fighting vehicles",
      "icon": "https://russianwarship.rip/images/icons/icon-bbm.svg"
    },
    "artillery_systems": {
      "title": "Artillery systems",
      "icon": "https://russianwarship.rip/images/icons/icon-art.svg"
    },
    "mlrs": {
      "title": "Multiple Launch Rocket System",
      "icon": "https://russianwarship.rip/images/icons/icon-rszv.svg"
    },
    "aa_warfare_systems": {
      "title": "Anti-aircraft warfare systems",
      "icon": "https://russianwarship.rip/images/icons/icon-ppo.svg"
    },
    "planes": {
      "title": "Planes",
      "icon": "https://russianwarship.rip/images/icons/icon-plane.svg"
    },
    "helicopters": {
      "title": "Helicopters",
      "icon": "https://russianwarship.rip/images/icons/icon-helicopter.svg"
    },
    "vehicles_fuel_tanks": {
      "title": "Vehicles and fuel tanks",
      "icon": "https://russianwarship.rip/images/icons/icon-auto.svg"
    },
    "warships_cutters": {
      "title": "Warships and cutters",
      "icon": "https://russianwarship.rip/images/icons/icon-ship.svg"
    },
    "cruise_missiles": {
      "title": "Cruise missiles",
      "icon": "https://russianwarship.rip/images/icons/icon-rocket.svg"
    },
    "uav_systems": {
      "title": "Unmanned aerial vehicle systems",
      "icon": "https://russianwarship.rip/images/icons/icon-bpla.svg"
    },
    "special_military_equip": {
      "title": "Special military equipment",
      "icon": "https://russianwarship.rip/images/icons/icon-special.svg"
    },
    "atgm_srbm_systems": {
      "title": "Anti-tank guided missile and short-range ballistic missile systems",
      "icon": "https://russianwarship.rip/images/icons/icon-trk.svg"
    },
    "submarines": {
      "title": "Submarines",
      "icon": "https://russianwarship.rip/images/icons/icon-submarine.svg"
    }
  }
}
export default function StatsOnDate() { 
  // Получаем тип всех ключей ('personnel_units' | 'tanks' | ...)
  type CategoryKey = keyof typeof termsJSON.data;
  // Превращаем ключи объекта в массив с правильным типом
  const categories = Object.keys(termsJSON.data) as CategoryKey[];

  return (
    <View style={ styles.grid}>
      {categories.map((key) => (
        <StatsOnDateItem key={ key}
          statsAll={statsJSON.data.stats[key]}
          statsDay={statsJSON.data.increase[key]}
          terms={ termsJSON.data[key]}
        />
      ))}
    </View>
  ); 
}

const styles = StyleSheet.create({
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    rowGap: 8, // вертикальный отступ между рядами плиток
  },
});
