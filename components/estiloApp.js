import { StyleSheet } from 'react-native';

const cores = {
  bg: '#f2f6ff',
  card: '#ffffff',
  border: '#e5e7eb',
  text: '#111827',
  muted: '#6b7280',
  primary: '#ef5350',
};

const estilo = StyleSheet.create({
  superior: {
    fontSize: 28,
    fontWeight: '800',
    marginBottom: 16,
    marginTop: 28,
    textAlign: 'center',
    color: cores.blue,
    letterSpacing: 0.5,
    textShadowColor: 'rgba(0,0,0,0.08)',
    textShadowOffset: { width: 0, height: 1 },
    textShadowRadius: 2
  },
  container: {
    flex: 1,
    backgroundColor: cores.bg,
    flexDirection: 'column',
    justifyContent: 'flex-start',
    paddingTop: 20,
    paddingBottom: 16,
    paddingHorizontal: 14
  },
  item: {
    backgroundColor: cores.card,
    borderRadius: 14,
    paddingVertical: 14,
    paddingHorizontal: 16,
    marginTop: 10,
    marginBottom: 10,
    borderWidth: 1,
    borderColor: cores.border,
    shadowColor: '#000',
    shadowOpacity: 0.12,
    shadowOffset: { width: 0, height: 2 },
    shadowRadius: 6,
    elevation: 3,
    overflow: 'hidden'
  },
  itemBar: {
    position: 'absolute',
    top: 0, left: 0, right: 0,
    height: 4,
    backgroundColor: cores.primary
  },
  itemTitulo: {
    fontSize: 16,
    fontWeight: '700',
    color: cores.text,
    marginBottom: 6,
    letterSpacing: 0.2
  },
  itemLinha: {
    fontSize: 14,
    color: cores.text,
    marginTop: 2
  },
  itemMuted: {
    fontSize: 12,
    color: cores.muted,
    marginTop: 2
  },
  tagLinha: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginTop: 8
  },
  tag: {
    backgroundColor: cores.pika,
    borderColor: cores.pikaBorder,
    borderWidth: 1,
    paddingVertical: 4,
    paddingHorizontal: 10,
    borderRadius: 999,
    marginRight: 8,
    marginBottom: 8
  },
  tagTxt: {
    color: cores.primary,
    fontSize: 12,
    fontWeight: '700',
    letterSpacing: 0.3
  },
  divisor: {
    height: 1,
    backgroundColor: '#f1f5f9',
    marginVertical: 8
  }
});

export default estilo;
