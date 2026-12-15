import { StyleSheet } from 'react-native';

export const commonStyles = StyleSheet.create({
  scrollContent: {
    paddingVertical: 20,
    paddingHorizontal: 5,
    gap: 16,
  },
  pageTitle: {
    fontSize: 24,
    fontWeight: '700',
    color: '#FFFFFF',
    textAlign: 'center',
    marginBottom: 8,
  },
  card: {
    backgroundColor: 'rgba(255, 255, 255, 0.92)',
    borderRadius: 16,
    padding: 16,
    gap: 12,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 3,
  },
  cardHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  cardSubtitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#111111',
  },
  bodyText: {
    fontSize: 15,
    lineHeight: 22,
    color: '#333333',
  },
  pressed: {
    opacity: 0.65,
  },
});