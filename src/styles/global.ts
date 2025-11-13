import { StyleSheet } from "react-native";

export const colors = {
  primary: "#FF8C00",
  secondary: "#FFF5E6",
  background: "#F8F8F8",
  text: "#333",
  lightGray: "#E6E6E6",
};

export const globalStyles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 16,
    paddingVertical: 10,
    backgroundColor: "#fff",
    borderBottomWidth: 1,
    borderBottomColor: colors.lightGray,
  },
  logoText: {
    color: colors.primary,
    fontWeight: "bold",
    fontSize: 20,
  },
  storiesContainer: {
    flexDirection: "row",
    paddingVertical: 10,
    paddingHorizontal: 8,
    backgroundColor: "#fff",
  },
  storyItem: {
    alignItems: "center",
    marginHorizontal: 8,
  },
  storyImage: {
    width: 60,
    height: 60,
    borderRadius: 30,
    borderWidth: 2,
    borderColor: colors.primary,
  },
  storyName: {
    marginTop: 4,
    fontSize: 12,
    color: colors.text,
  },
  postCard: {
    backgroundColor: "#fff",
    margin: 10,
    borderRadius: 16,
    overflow: "hidden",
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  postHeader: {
    flexDirection: "row",
    alignItems: "center",
    padding: 10,
  },
  postUserImage: {
    width: 40,
    height: 40,
    borderRadius: 20,
    marginRight: 8,
  },
  postUserName: {
    fontWeight: "bold",
    color: colors.text,
  },
  postImage: {
    width: "100%",
    height: 250,
  },
  postDescription: {
    padding: 10,
    color: colors.text,
  },
});
