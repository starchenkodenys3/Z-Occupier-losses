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
    textAlign: 'center',
    marginBottom: 8,
  },
  card: {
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
  },
  bodyText: {
    fontSize: 15,
    lineHeight: 22,
  },
  pressed: {
    opacity: 0.65,
  },
});