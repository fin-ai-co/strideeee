import SwiftUI

struct ChatView: View {
    @State private var draft = ""
    @State private var isVoiceEnabled = false

    private let messages: [ChatMessage] = [
        .init(role: .assistant, text: "I can help with the current stain fix. Want a vinegar-free option?", time: "10:42 AM"),
        .init(role: .user, text: "Yes, I don't have white vinegar. What can I use instead?", time: "10:43 AM"),
        .init(role: .assistant, text: "Use diluted dish soap + warm water. I can guide exact pressure and timing.", time: "10:43 AM")
    ]

    var body: some View {
        ZStack {
            LinearGradient(
                colors: [Color(white: 0.98), Color.indigo.opacity(0.15), Color.teal.opacity(0.12)],
                startPoint: .top,
                endPoint: .bottom
            )
            .ignoresSafeArea()

            VStack(spacing: 0) {
                chatHeader
                messageList
                composer
            }
            .safeAreaInset(edge: .bottom) {
                Color.clear.frame(height: 8)
            }
        }
        .navigationTitle("AI Chat")
        .navigationBarTitleDisplayMode(.inline)
    }

    private var chatHeader: some View {
        GlassCard {
            HStack(spacing: 12) {
                Image(systemName: "sparkles")
                    .font(.title3.weight(.bold))
                    .foregroundStyle(.teal)
                    .padding(10)
                    .background(.thinMaterial, in: Circle())

                VStack(alignment: .leading, spacing: 2) {
                    Text("Context-Aware Assistant")
                        .font(.headline)
                    Text("Linked to: White shirt coffee stain")
                        .font(.caption)
                        .foregroundStyle(.secondary)
                }
                Spacer()
            }
            .padding(14)
        }
        .padding(.horizontal, 16)
        .padding(.top, 10)
        .padding(.bottom, 6)
    }

    private var messageList: some View {
        ScrollView {
            LazyVStack(spacing: 12) {
                ForEach(messages) { message in
                    messageBubble(message)
                }
            }
            .padding(.horizontal, 16)
            .padding(.vertical, 8)
        }
    }

    private func messageBubble(_ message: ChatMessage) -> some View {
        HStack {
            if message.role == .assistant {
                bubble(message, alignment: .leading)
                Spacer(minLength: 44)
            } else {
                Spacer(minLength: 44)
                bubble(message, alignment: .trailing)
            }
        }
    }

    private func bubble(_ message: ChatMessage, alignment: HorizontalAlignment) -> some View {
        VStack(alignment: alignment, spacing: 6) {
            Text(message.text)
                .font(.body)
                .padding(.horizontal, 14)
                .padding(.vertical, 12)
                .background(
                    message.role == .assistant
                    ? AnyShapeStyle(.ultraThinMaterial)
                    : AnyShapeStyle(Color.teal.opacity(0.86))
                )
                .foregroundStyle(message.role == .assistant ? .primary : .white)
                .clipShape(RoundedRectangle(cornerRadius: 18, style: .continuous))
                .overlay(
                    RoundedRectangle(cornerRadius: 18, style: .continuous)
                        .strokeBorder(Color.white.opacity(0.38), lineWidth: 1)
                )
                .shadow(color: .black.opacity(0.12), radius: 10, x: 0, y: 4)

            Text(message.time)
                .font(.caption2)
                .foregroundStyle(.secondary)
                .padding(.horizontal, 4)
        }
    }

    private var composer: some View {
        GlassCard {
            HStack(spacing: 10) {
                Button {
                    isVoiceEnabled.toggle()
                } label: {
                    Image(systemName: "waveform.circle.fill")
                        .font(.system(size: 28))
                        .foregroundStyle(isVoiceEnabled ? .green : .teal)
                }
                .buttonStyle(.plain)
                .contentShape(Rectangle())

                TextField("Ask a follow-up...", text: $draft)
                    .textFieldStyle(.plain)
                    .padding(.horizontal, 12)
                    .padding(.vertical, 12)
                    .background(Color.white.opacity(0.7), in: RoundedRectangle(cornerRadius: 14, style: .continuous))

                Button {
                    draft = ""
                } label: {
                    Image(systemName: "arrow.up.circle.fill")
                        .font(.system(size: 30))
                        .foregroundStyle(.teal)
                }
                .buttonStyle(.plain)
                .disabled(draft.trimmingCharacters(in: .whitespacesAndNewlines).isEmpty)
                .opacity(draft.trimmingCharacters(in: .whitespacesAndNewlines).isEmpty ? 0.5 : 1)
            }
            .padding(12)
        }
        .padding(.horizontal, 16)
        .padding(.top, 6)
    }
}

private struct ChatMessage: Identifiable {
    enum Role {
        case user
        case assistant
    }

    let id = UUID()
    let role: Role
    let text: String
    let time: String
}

#Preview("Chat - iPhone 15") {
    NavigationStack {
        ChatView()
    }
    .previewDevice("iPhone 15")
}
