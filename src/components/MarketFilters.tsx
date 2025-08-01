import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
} from 'react-native';

export type SortType = 'rank' | 'name' | 'price' | 'change' | 'marketCap';
export type FilterType = 'all' | 'gainers' | 'losers' | 'top10' | 'top50';

interface MarketFiltersProps {
  sortBy: SortType;
  filterBy: FilterType;
  onSortChange: (sort: SortType) => void;
  onFilterChange: (filter: FilterType) => void;
  showSortModal: boolean;
  showFilterModal: boolean;
  onShowSortModal: () => void;
  onShowFilterModal: () => void;
  onHideSortModal: () => void;
  onHideFilterModal: () => void;
}

const MarketFilters: React.FC<MarketFiltersProps> = ({
  sortBy,
  filterBy,
  onSortChange,
  onFilterChange,
  showSortModal,
  showFilterModal,
  onShowSortModal,
  onShowFilterModal,
  onHideSortModal,
  onHideFilterModal,
}) => {
  const getSortLabel = (sortType: SortType) => {
    switch (sortType) {
      case 'rank': return 'Rank';
      case 'name': return 'Name';
      case 'price': return 'Price';
      case 'change': return '24h Change';
      case 'marketCap': return 'Market Cap';
      default: return 'Rank';
    }
  };

  const getFilterLabel = (filterType: FilterType) => {
    switch (filterType) {
      case 'all': return 'All';
      case 'gainers': return 'Gainers';
      case 'losers': return 'Losers';
      case 'top10': return 'Top 10';
      case 'top50': return 'Top 50';
      default: return 'All';
    }
  };

  return (
    <View style={styles.container}>
      <View style={styles.filterSortContainer}>
        <TouchableOpacity 
          style={styles.filterButton}
          onPress={onShowFilterModal}
        >
          <Text style={styles.filterButtonText}>📊 {getFilterLabel(filterBy)}</Text>
        </TouchableOpacity>
        
        <TouchableOpacity 
          style={styles.sortButton}
          onPress={onShowSortModal}
        >
          <Text style={styles.sortButtonText}>📈 {getSortLabel(sortBy)}</Text>
        </TouchableOpacity>
      </View>

      {/* Sort Options Modal */}
      {showSortModal && (
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <View style={styles.modalHeader}>
              <Text style={styles.modalTitle}>Sort By</Text>
              <TouchableOpacity onPress={onHideSortModal}>
                <Text style={styles.closeButton}>✕</Text>
              </TouchableOpacity>
            </View>
            <View style={styles.modalOptionsContainer}>
              {(['rank', 'name', 'price', 'change', 'marketCap'] as SortType[]).map((sortType) => (
                <TouchableOpacity
                  key={sortType}
                  style={[
                    styles.modalOption,
                    sortBy === sortType && styles.selectedOption
                  ]}
                  onPress={() => {
                    onSortChange(sortType);
                    onHideSortModal();
                  }}
                >
                  <Text style={[
                    styles.modalOptionText,
                    sortBy === sortType && styles.selectedOptionText
                  ]}>
                    {getSortLabel(sortType)}
                  </Text>
                  {sortBy === sortType && <Text style={styles.checkmark}>✓</Text>}
                </TouchableOpacity>
              ))}
            </View>
          </View>
        </View>
      )}

      {/* Filter Options Modal */}
      {showFilterModal && (
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <View style={styles.modalHeader}>
              <Text style={styles.modalTitle}>Filter By</Text>
              <TouchableOpacity onPress={onHideFilterModal}>
                <Text style={styles.closeButton}>✕</Text>
              </TouchableOpacity>
            </View>
            <View style={styles.modalOptionsContainer}>
              {(['all', 'gainers', 'losers', 'top10', 'top50'] as FilterType[]).map((filterType) => (
                <TouchableOpacity
                  key={filterType}
                  style={[
                    styles.modalOption,
                    filterBy === filterType && styles.selectedOption
                  ]}
                  onPress={() => {
                    onFilterChange(filterType);
                    onHideFilterModal();
                  }}
                >
                  <Text style={[
                    styles.modalOptionText,
                    filterBy === filterType && styles.selectedOptionText
                  ]}>
                    {getFilterLabel(filterType)}
                  </Text>
                  {filterBy === filterType && <Text style={styles.checkmark}>✓</Text>}
                </TouchableOpacity>
              ))}
            </View>
          </View>
        </View>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    marginBottom: 12,
  },
  filterSortContainer: {
    flexDirection: 'row',
    gap: 12,
  },
  filterButton: {
    flex: 1,
    backgroundColor: 'rgba(255, 255, 255, 0.08)',
    borderRadius: 8,
    paddingVertical: 8,
    paddingHorizontal: 12,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.1)',
  },
  sortButton: {
    flex: 1,
    backgroundColor: 'rgba(255, 255, 255, 0.08)',
    borderRadius: 8,
    paddingVertical: 8,
    paddingHorizontal: 12,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.1)',
  },
  filterButtonText: {
    fontSize: 12,
    color: '#ffffff',
    fontWeight: '600',
  },
  sortButtonText: {
    fontSize: 12,
    color: '#ffffff',
    fontWeight: '600',
  },
  modalOverlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: 'rgba(0, 0, 0, 0.8)',
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: 1000,
  },
  modalContent: {
    backgroundColor: 'rgba(15, 15, 35, 0.95)',
    borderRadius: 16,
    padding: 20,
    width: '80%',
    maxHeight: '60%',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.1)',
  },
  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20,
    paddingBottom: 10,
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(255, 255, 255, 0.1)',
  },
  modalTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#ffffff',
  },
  closeButton: {
    fontSize: 20,
    color: 'rgba(255, 255, 255, 0.6)',
    fontWeight: 'bold',
  },
  modalOptionsContainer: {
    gap: 8,
  },
  modalOption: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 16,
    paddingHorizontal: 16,
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
    borderRadius: 12,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.1)',
  },
  selectedOption: {
    backgroundColor: 'rgba(102, 126, 234, 0.2)',
    borderColor: 'rgba(102, 126, 234, 0.5)',
  },
  modalOptionText: {
    fontSize: 16,
    color: '#ffffff',
    fontWeight: '500',
  },
  selectedOptionText: {
    color: '#667eea',
    fontWeight: '600',
  },
  checkmark: {
    fontSize: 18,
    color: '#667eea',
    fontWeight: 'bold',
  },
});

export default MarketFilters; 