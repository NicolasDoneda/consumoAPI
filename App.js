import React, {useState, useEffect} from 'react';
import {Text, View, FlatList} from 'react-native';
import estilo from './components/estiloApp';

const request = async (callback) => {
  const r = await fetch('https://pokeapi.co/api/v2/pokemon?limit=150');
  const j = await r.json();
  const base = j?.results ?? [];
  const out = await Promise.all(
    base.map(async (p) => {
      try {
        const d = await fetch(p.url);
        const x = await d.json();
        return { name: x.name, mass: `${x.weight / 10} kg` };
      } catch {
        return { name: p.name, mass: '-' };
      }
    })
  );
  callback(out);
};

export default function App(){
  const [registros, setRegistros] = useState([]);

  useEffect(() => {
    request(setRegistros);
  },[]);

  return (
    <View style={estilo.container}>
      <View>
        <Text style={estilo.superior}>Pokémon</Text>
      </View>

      <FlatList
        data={registros}
        keyExtractor={(item) => item.name}
        renderItem={({item}) => (
          <View style={estilo.item}>
            <View style={estilo.itemBar} />
            <Text style={estilo.itemTitulo}>{item.name}</Text>
            <View style={estilo.divisor} />
            <Text style={estilo.itemLinha}>Nome: {item.name}{'\n'}</Text>
            <Text style={estilo.itemLinha}>Peso: {item.mass}{'\n'}</Text>
          </View>
        )}
        contentContainerStyle={{ paddingBottom: 16 }}
      />
    </View>
  );
}
