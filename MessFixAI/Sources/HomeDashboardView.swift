import SwiftUI

struct HomeDashboardView: View {
    private let quickCategories = [
        "Stains", "Hinges", "Plants", "Scuffs", "Appliances"
    ]

    private let recentFixes: [FixItem] = [
        .init(title: "White shirt coffee stain", score: "Removed 96%", timeSaved: "12 min saved"),
        .init(title: "Bathroom hinge squeak", score: "Noise reduced 100%", timeSaved: "18 min saved"),
        .init(title: "Monstera drooping leaves", score: "Recovery score +72", timeSaved: "Avoided replacement")
    ]

    var body: some View {
        ZStack {
            LinearGradient(
                colors: [Color(white: 0.98), Color.teal.opacity(0.14), Color.blue.opacity(0.16)],
                startPoint: .topLeading,
                endPoint: .bottomTrailing
            )
            .ignoresSafeArea()

            ScrollView(showsIndicators: false) {
                VStack(alignment: .leading, spacing: 20) {
                    heroCard

                    quickCategoriesSection

                    emergencySection

                    recentFixesSection

                    tipCard
                }
                .padding(.horizontal, 16)
                .padding(.top, 12)
                .padding(.bottom, 24)
            }
        }
        .navigationTitle("MessFix AI")
        .navigationBarTitleDisplayMode(.large)
        .safeAreaInset(edge: .bottom) {
            Color.clear.frame(height: 8)
        }
    }

    private var heroCard: some View {
        GlassCard {
            VStack(alignment: .leading, spacing: 14) {
                Text("Snap any mess. Fix it live.")
                    .font(.system(size: 31, weight: .bold, design: .rounded))
                    .foregroundStyle(.primary)

                Text("AI diagnosis + real-time AR guidance for everyday household fixes.")
                    .font(.subheadline)
                    .foregroundStyle(.secondary)

                Button {
                } label: {
                    Label("Snap a Problem", systemImage: "camera.circle.fill")
                        .font(.headline)
                        .frame(maxWidth: .infinity)
                        .padding(.vertical, 14)
                }
                .buttonStyle(.borderedProminent)
                .tint(.teal)
                .clipShape(RoundedRectangle(cornerRadius: 16, style: .continuous))
                .contentShape(RoundedRectangle(cornerRadius: 16, style: .continuous))
            }
            .padding(20)
        }
    }

    private var quickCategoriesSection: some View {
        VStack(alignment: .leading, spacing: 12) {
            Text("Quick Categories")
                .font(.headline)
                .padding(.horizontal, 4)

            ScrollView(.horizontal, showsIndicators: false) {
                HStack(spacing: 12) {
                    ForEach(quickCategories, id: \.self) { category in
                        Button {
                        } label: {
                            Text(category)
                                .font(.subheadline.weight(.semibold))
                                .padding(.horizontal, 16)
                                .padding(.vertical, 12)
                                .foregroundStyle(.primary)
                        }
                        .buttonStyle(.plain)
                        .background(.thinMaterial, in: Capsule())
                        .overlay(
                            Capsule().strokeBorder(Color.white.opacity(0.35), lineWidth: 1)
                        )
                        .shadow(color: .black.opacity(0.08), radius: 8, x: 0, y: 4)
                    }
                }
                .padding(.horizontal, 2)
            }
        }
    }

    private var emergencySection: some View {
        GlassCard {
            HStack(spacing: 14) {
                Image(systemName: "bolt.fill")
                    .foregroundStyle(.yellow)
                    .font(.title3.weight(.bold))
                    .padding(10)
                    .background(Color.yellow.opacity(0.2), in: Circle())

                VStack(alignment: .leading, spacing: 4) {
                    Text("Quick Fix Mode")
                        .font(.headline)
                    Text("Get a 60-second emergency protocol")
                        .font(.subheadline)
                        .foregroundStyle(.secondary)
                }

                Spacer(minLength: 8)

                Button("Start") {
                }
                .buttonStyle(.bordered)
                .controlSize(.large)
            }
            .padding(16)
        }
    }

    private var recentFixesSection: some View {
        VStack(alignment: .leading, spacing: 12) {
            Text("Recent Fixes")
                .font(.headline)
                .padding(.horizontal, 4)

            ForEach(recentFixes) { fix in
                GlassCard {
                    VStack(alignment: .leading, spacing: 10) {
                        HStack(alignment: .top, spacing: 12) {
                            RoundedRectangle(cornerRadius: 12, style: .continuous)
                                .fill(LinearGradient(colors: [.teal.opacity(0.5), .blue.opacity(0.45)], startPoint: .topLeading, endPoint: .bottomTrailing))
                                .frame(width: 78, height: 78)
                                .overlay(Image(systemName: "photo.on.rectangle.angled").foregroundStyle(.white).font(.title3))

                            VStack(alignment: .leading, spacing: 6) {
                                Text(fix.title)
                                    .font(.subheadline.weight(.semibold))
                                    .lineLimit(2)

                                Label(fix.score, systemImage: "checkmark.seal.fill")
                                    .font(.caption)
                                    .foregroundStyle(.green)

                                Label(fix.timeSaved, systemImage: "clock.fill")
                                    .font(.caption)
                                    .foregroundStyle(.secondary)
                            }
                            Spacer()
                        }

                        Button("View Before / After") {
                        }
                        .buttonStyle(.bordered)
                        .controlSize(.large)
                    }
                    .padding(14)
                }
            }
        }
    }

    private var tipCard: some View {
        GlassCard {
            VStack(alignment: .leading, spacing: 8) {
                Label("Seasonal Alert", systemImage: "drop.fill")
                    .font(.headline)
                    .foregroundStyle(.blue)

                Text("NYC hard water season: run a quick mineral check before washing delicate fabrics.")
                    .font(.subheadline)
                    .foregroundStyle(.primary)

                Text("Updated today")
                    .font(.caption)
                    .foregroundStyle(.secondary)
            }
            .padding(16)
        }
    }
}

private struct FixItem: Identifiable {
    let id = UUID()
    let title: String
    let score: String
    let timeSaved: String
}

#Preview("Home - iPhone 15") {
    NavigationStack {
        HomeDashboardView()
    }
    .previewDevice("iPhone 15")
}
