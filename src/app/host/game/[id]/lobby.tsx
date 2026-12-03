import { Participant, supabase } from '@/types/types'
import { useQRCode } from 'next-qrcode'

export default function Lobby({
  participants: participants,
  gameId,
}: {
  participants: Participant[]
  gameId: string
}) {
  const { Canvas } = useQRCode()

  const joinUrl = `https://kahoot-alternative.vercel.app/game/${gameId}`
  const hasParticipants = participants.length > 0

  const onClickStartGame = async () => {
    const { data, error } = await supabase
      .from('games')
      .update({ phase: 'quiz' })
      .eq('id', gameId)
    if (error) {
      return alert(error.message)
    }
  }

  return (
    <div className="flex justify-center items-center min-h-screen">
      <div className="flex justify-between m-auto bg-black p-12">
        <div className="w-96">
          <div className="flex justify-start flex-wrap pb-4">
            {participants.map((participant) => (
              <div
                className="text-xl m-2 p-2 bg-green-500"
                key={participant.id}
              >
                {participant.nickname}
              </div>
            ))}
          </div>

          <button
            className="mx-auto bg-white py-4 px-12 block text-black disabled:opacity-50 disabled:cursor-not-allowed"
            onClick={onClickStartGame}
            disabled={!hasParticipants}
          >
            Start Game
          </button>
          {!hasParticipants && (
            <p className="text-center pt-2">Waiting for players to join…</p>
          )}
          <p className="text-sm text-gray-300 pt-4">
            This screen is the host view: it shows the questions and the
            scores. Players join on their own phone or computer by scanning the
            QR code or opening{' '}
            <a href={joinUrl} className="underline break-all">
              {joinUrl}
            </a>
            , and answer there.
          </p>
        </div>
        <div className="pl-4">
          {/* <img src="/qr.png" alt="QR code" /> */}
          <Canvas
            text={joinUrl}
            options={{
              errorCorrectionLevel: 'M',
              margin: 3,
              scale: 4,
              width: 400,
            }}
          />
        </div>
      </div>
    </div>
  )
}
